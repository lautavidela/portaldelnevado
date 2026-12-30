import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync,existsSync,statSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {place, gallery, events, routes, contact, reviews} from '../src/content.mjs'
import {metadata, publicOrigin, searchFiles} from '../src/seo.mjs'
import api from '../assets/consulta.js'
const {todayIn, nights, dateError, monthAt, addDays, toWhatsApp} = api

test('medianoche en Mendoza',()=>{
  assert.equal(todayIn(place.zone,new Date('2027-01-01T02:59:59Z')),'2026-12-31')
  assert.equal(todayIn(place.zone,new Date('2027-01-01T03:00:00Z')),'2027-01-01')
})
test('estadías y cambios de mes y año',()=>{
  for(const [start,end,n] of [
    ['2027-01-15','2027-01-18',3], ['2027-01-31','2027-02-02',2],
    ['2026-12-30','2027-01-02',3], ['2028-02-28','2028-03-01',2],
  ]){
    assert.equal(nights(start,end),n)
    assert.equal(addDays(start,n),end)
    assert.equal(dateError(start,start,end),'')
    assert.ok(dateError(end,start,end))
    assert.ok(dateError(start,start,start))
    assert.ok(dateError(start,end,start))
    assert.ok(dateError(start,start,''))
  }
  assert.equal(monthAt('2027-12-31',1),'2028-01-01')
})
function message(data){
  const link = new URL(toWhatsApp(place.whatsapp,place.name,data))
  assert.equal(link.origin+link.pathname,place.whatsapp)
  assert.equal(link.searchParams.size,1)
  assert.equal(link.hash,'')
  return link.searchParams.get('text')
}
test('borrador sin campos opcionales vacíos y con caracteres especiales',()=>{
  const d={arrival:'2027-01-15',departure:'2027-01-18',adults:'2',children:'0',notes:'¿Pileta & jacuzzi? 100% + #1\nOtra línea'}
  const text=message(d)
  assert.match(text,/Noches: 3/)
  assert.doesNotMatch(text,/Menores|Domos solicitados|nombre es|undefined/)
  assert.ok(text.includes(d.notes))
  const full=message({...d,children:'1',domes:'2',person:'José Ñ.'})
  for(const piece of ['Menores: 1','Domos solicitados: 2','José Ñ.','15/01/2027','18/01/2027']) assert.ok(full.includes(piece))
})
test('eventos con y sin fecha',()=>{
  for(const [,,type] of events){
    const d={type,guests:'75'}
    assert.ok(message(d).includes(type))
    assert.doesNotMatch(message(d),/Fecha|undefined|Observaciones/)
    assert.match(message({...d,date:'2027-01-15'}),/15\/01\/2027/)
  }
})
test('las rutas finales, las anclas y los recursos se resuelven localmente',()=>{
  for(const {src} of Object.values(gallery)) assert.ok(existsSync(src),src)
  for(const file of Object.values(routes)){
    const html=readFileSync(file,'utf8')
    const live=existsSync('sitemap.xml')
    assert.ok(html.includes(`name="robots" content="${live?'index,follow':'noindex,nofollow'}"`))
    assert.equal(html.includes('rel="canonical"'),live)
    for(const [,raw] of html.matchAll(/(?:href|src)="([^"]*)"/g)){
      if(/^https?:|^tel:/.test(raw)) continue
      const [ref,id]=raw.split('#')
      const path=ref?resolve(dirname(file),ref.split('?')[0]):file
      const target=statSync(path).isDirectory()?resolve(path,'index.html'):path
      assert.ok(existsSync(target),file+' → '+target)
      if(id) assert.ok(readFileSync(target,'utf8').includes('id="'+id+'"'),raw)
    }
    for(const [,list] of html.matchAll(/srcset="([^"]+)"/g)){
      for(const entry of list.split(', ')) assert.ok(existsSync(resolve(dirname(file),entry.split(' ')[0])))
    }
  }
})

test('las copias locales de los módulos para disco coinciden con las fuentes',()=>{
  const html=readFileSync(routes.home,'utf8')
  const modules=[...html.matchAll(/data:text\/javascript;base64,([A-Za-z0-9+/=]+)/g)]
  const names=['lib','word-highlight/moment']
  if(existsSync('robots.txt')){
    assert.equal(modules.length,0)
    for(const name of names) assert.ok(existsSync('assets/moments/'+name+'.js'))
    for(const file of ['motion/motion','moments/moments']) assert.ok(html.includes(`type="module" src="assets/${file}.js"`))
    return
  }
  assert.equal(modules.length,names.length)
  for(const [i,name] of names.entries()){
    assert.deepEqual(Buffer.from(modules[i][1],'base64'),readFileSync('assets/moments/'+name+'.js'))
  }
})

test('contactos, consultas y marca',()=>{
  assert.equal(place.phone,'2625-668100')
  assert.equal(place.whatsapp,'https://wa.me/5492625668100')
  for(const [intent,needle] of [['general','complejo'],['stay','domos'],['event','salón']]){
    const url=new URL(contact(intent))
    assert.equal(url.origin+url.pathname,place.whatsapp)
    assert.ok(url.searchParams.get('text').includes(needle))
  }
  const html=readFileSync(routes.home,'utf8')
  const entity=JSON.parse(html.match(/application\/ld\+json">([^<]+)</)[1])
  assert.equal(entity.telephone,'+'+place.mobile)
  assert.equal(entity.hasMap,place.maps)
  assert.deepEqual(entity.sameAs,[place.instagram])
  assert.ok(html.includes('Todos los derechos reservados.'))
  for(const file of Object.values(routes)){
    const page=readFileSync(file,'utf8')
    assert.doesNotMatch(page,/no oficial|propuesta|localhost|prototipo|lorem ipsum|href="#?"|alert\(/i)
    assert.ok(page.includes(place.notice))
    for(const [,href] of page.matchAll(/href="(https?:[^"]+)"/g)){
      if(href.startsWith('https://wa.me/')) assert.equal(href,contact(file===routes.stay?'stay':file===routes.event?'event':'general'))
      else assert.ok([place.instagram,place.maps,reviews.url].includes(href)||page.includes('rel="canonical" href="'+href+'"'))
    }
  }
})

test('el libro de visitas separa la valoración de Google de las reseñas seleccionadas',()=>{
  const html=readFileSync(routes.home,'utf8')
  const book=html.match(/<section [^>]*id="experiencia"[^>]*>[\s\S]*?<\/section>/)?.[0]
  assert.ok(book && book.includes('Libro de <em>visitas</em>'))
  assert.doesNotMatch(book,/<img\b/)
  assert.doesNotMatch(html,/photo-chapters|El placer de/)
  assert.ok(book.includes(`<span>${reviews.average.toLocaleString('es-AR')}</span> de 5`))
  assert.ok(book.includes(`${reviews.total} opiniones en Google`))
  assert.ok(book.includes(`href="${reviews.url}"`))
  assert.equal(new URL(reviews.url).origin,'https://www.google.com')
  assert.match(reviews.url,/0xf0b16a6c3d71210c.*!9m1!1b1/)
  const pages=[...book.matchAll(/<figure [^>]*>[\s\S]*?<\/figure>/g)]
  assert.equal(pages.length,reviews.selection.length)
  assert.equal(pages.filter(([page])=>page.includes('aria-hidden="false"')).length,1)
  for(const [i,[author,stars,quote]] of reviews.selection.entries()){
    const [page]=pages[i]
    assert.ok(page.includes(`<span>${author}</span>`))
    assert.ok(page.includes(`aria-label="${stars} de 5 estrellas"`))
    assert.ok(page.includes(`<blockquote>“${quote}”</blockquote>`))
  }
})

test('indexación solo con entorno y dominio, canónicas, tarjeta y sitemap',()=>{
  const env={SITE_ENV:'production'}
  assert.equal(publicOrigin({SITE_URL:'https://example.org'}),'')
  assert.deepEqual(Object.keys(searchFiles('')),['robots.txt'])
  for(const SITE_URL of ['', 'https://localhost','http://example.org','https://example.org/a','https://demo.workers.dev','https://a:b@example.org','https://example.org/?a']){
    assert.throws(()=>publicOrigin({...env,SITE_URL}))
  }
  // Origen reservado para este ensayo en memoria. Nunca se escribe en el sitio.
  const origin=publicOrigin({...env,SITE_URL:'https://example.org/'})
  const files=searchFiles(origin)
  assert.match(files['robots.txt'],/Allow: \/\nSitemap:/)
  for(const [type,path] of [['','/'],['estadia','/reservar/'],['salon','/eventos/']]){
    const head=metadata(type,origin)
    assert.ok(head.includes(`rel="canonical" href="${origin+path}"`))
    assert.ok(head.includes(`property="og:url" content="${origin+path}"`))
    assert.equal(head.split(origin+'/assets/compartir/portal.png').length,3)
    assert.ok(files['sitemap.xml'].includes(`<loc>${origin+path}</loc>`))
    assert.doesNotMatch(metadata(type,''),/canonical|og:url|example\.org/)
  }
})
test('el catálogo, las vistas ampliadas y los selectores están completos',()=>{
  const html=readFileSync(routes.home,'utf8')
  const data=JSON.parse(html.match(/id="catalog">([^<]+)<\/script>/)[1])
  assert.equal(data.slides.length,3)
  assert.equal(data.events.length,7)
  assert.equal(data.spaces.length,4)
  assert.equal(Object.keys(data.gallery).length,18)
  for(const [id,entry] of Object.entries(data.gallery)){
    assert.ok(existsSync(entry.full))
    assert.ok(existsSync(entry.small))
    assert.ok(html.includes('data-key="'+id+'"'))
  }
  const booking=readFileSync(routes.event,'utf8')
  for(const [id] of events){
    assert.ok(booking.includes('value="'+id+'"'))
    assert.ok(html.includes('data-event="'+id+'"'))
  }
})
