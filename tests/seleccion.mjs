// Control local de las 22 posiciones contra el archivo privado del selector.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {images,filters,gallery,events,chapters,slides} from '../src/content.mjs'

const readJSON = path => JSON.parse(readFileSync(path,'utf8').replace(/^\uFEFF/,''))
const {secciones} = readJSON('seleccion-fotografica.json')
const map = readJSON('src/seleccion.json')
const files = new Map()
const html = readFileSync('dist/index.html','utf8')
assert.equal(secciones.length,22)
assert.deepEqual(Object.keys(map),secciones.map(s=>s.id))
for(const {id,estado,seleccion:photo} of secciones){
  assert.equal(estado,'Confirmada')
  assert.ok(existsSync(photo.archivo))
  if(!files.has(photo.archivo)) files.set(photo.archivo,id)
  assert.equal(map[id].file,files.get(photo.archivo))
  assert.deepEqual(map[id].desk,photo.escritorio)
  assert.deepEqual(map[id].phone,photo.movil)
  assert.ok(html.includes(images[id].src),id)
  assert.ok(existsSync('dist/'+images[id].src))
  assert.ok(!html.includes(photo.archivo))
}
assert.deepEqual(slides.map(s=>s[0]),['escape','hero-piscina','hero-eventos'])
assert.deepEqual(chapters.map(c=>c[1]),[['experiencia-piscina'],['experiencia-jacuzzi'],['experiencia-aire']])
for(const [slug,,,key] of events)assert.equal(key,'evento-'+slug)
assert.deepEqual(Object.keys(filters),['todas','domos','interior','agua','parque','eventos'])
const group = name => Object.keys(gallery).filter(k=>gallery[k].groups.includes(name))
assert.deepEqual(group('domos'),['escape','interior','cocina','exterior','puerta','panorama','ocaso'])
assert.deepEqual(group('interior'),['interior','cocina','lavabo'])
assert.deepEqual(group('agua'),['galeria-agua-1','jacuzzi','reflejo'])
for(const [name,n] of [['parque',4],['eventos',3]]){
  assert.deepEqual(group(name),Array.from({length:n},(_,i)=>'galeria-'+name+'-'+(i+1)))
}
console.log(secciones.length,'posiciones confirmadas,',files.size,'originales y filtros verificados.')
