// Ejecutar desde la raíz luego de compilar con --cloudflare.
import assert from 'node:assert/strict'
import {readFileSync, readdirSync,statSync,existsSync} from 'node:fs'
import {posix} from 'node:path'
import {assets} from '../src/distribution.mjs'
import {routes} from '../src/content.mjs'
import {publicOrigin} from '../src/seo.mjs'
const base='dist/'
const origin=publicOrigin(process.env)
const files = readdirSync(base,{recursive:true}).map(p=>p.replaceAll('\\','/')).filter(p=>statSync(base+p).isFile())
const expected=[...assets,...Object.values(routes),'404.html','_headers','robots.txt']
if(origin) expected.push('sitemap.xml')
assert.deepEqual(files.sort(),expected.sort(),'Revisá la lista de archivos públicos')
const read = name=>readFileSync(base+name,'utf8')
let total=0,largest=0
const forbidden=/\b(?:demo|demostraci[oó]n|prototipo|prototype|propuesta|proposal|mockup|mock data|vista previa|preview|conceptual|lorem ipsum|próximamente|en desarrollo|no oficial|placeholder text|vite \+ react|untitled|chatgpt|openai|localhost|taste-skill|impeccable)\b|portal:prompt|archivo original exec-|127\.0\.0\.1|-----BEGIN [^-\n]*PRIVATE KEY|(?:api[_-]?key|secret|password|token)\s*[:=]\s*["'][\w-]{8,}/i
for(const f of files){
  const contents=readFileSync(base+f)
  largest=Math.max(largest,contents.length)
  total+=contents.length
  assert.ok(contents.length>0 && contents.length<=25*1024**2,f)
  if(f.endsWith('.webp')){
    // Comparación de todos los bloques de imagen con los originales, sin depender de un códec.
    const original=readFileSync(f)
    assert.equal(contents.length,original.length)
    for(let p=12;p+8<=contents.length;){
      const length=original.readUInt32LE(p+4)
      const end=p+8+length
      if(original.toString('ascii',p,p+4)==='XMP '){
        const xml=contents.toString('utf8',p+8,end)
        assert.doesNotMatch(xml,forbidden,f)
        assert.match(xml,/Recreación digital generada con inteligencia artificial/,f)
      }else assert.ok(contents.subarray(p,end).equals(original.subarray(p,end)),f)
      p=end+length%2
    }
    continue
  }
  if(/\.(woff2|png)$|LICENSE\.txt$/.test(f))continue
  const text=contents.toString('utf8')
  assert.doesNotMatch(text,forbidden,f)
  if(f.endsWith('.css')){
    for(const [,path] of text.matchAll(/url\(["']?([^'")]+)["']?\)/g)){
      if(!path.startsWith('data:')) assert.ok(files.includes(posix.join(posix.dirname(f),path)),f+' → '+path)
    }
  }
  if(f.endsWith('.html')){
    assert.equal(text.match(/<h1\b/g)?.length,1)
    const ids=[...text.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
    assert.equal(new Set(ids).size,ids.length,f+' IDs repetidos')
    for(const [,id] of text.matchAll(/aria-(?:controls|labelledby|describedby)="([^"]+)"/g))assert.ok(ids.includes(id),f+' → '+id)
    if(f==='404.html')continue
    for(const [,href] of text.matchAll(/(?:property="og:image"|name="twitter:image") content="([^"]+)"/g)){
      const file=origin?href.slice(origin.length+1):posix.join(posix.dirname(f),href)
      assert.ok(files.includes(file),f+' → '+href)
    }
    assert.equal(text.includes('rel="canonical"'),!!origin)
    assert.equal(text.includes('noindex,nofollow'),!origin)
  }
}
assert.equal(read('_headers').includes('noindex'),!origin)
assert.equal(existsSync(base+'sitemap.xml'),!!origin)
assert.equal(read('robots.txt').includes('Disallow: /'),!origin)
console.log(`${files.length} archivos, ${total} bytes, máximo ${largest}. Índice ${origin?'activo':'bloqueado'}. Sin rastros ni recursos faltantes.`)
