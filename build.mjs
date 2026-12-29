// Node.js 22. La versión local conserva los enlaces y módulos para abrir desde disco.
import {mkdirSync, writeFileSync, existsSync, lstatSync, rmSync} from 'node:fs'
import {dirname, join, resolve, sep} from 'node:path'
import {routes} from './src/content.mjs'
import {landing} from './src/landing.mjs'
import {formPage} from './src/forms.mjs'
import {origin, web} from './src/layout.mjs'
import {searchFiles} from './src/seo.mjs'
import {assets,resource,notFound} from './src/distribution.mjs'

const output = resolve(web?'dist':'.')
function save(file,content) {
  const target = join(output,file)
  if(!target.startsWith(output+sep)) throw new Error('Ruta fuera de la salida')
  if(Buffer.byteLength(content)>25*1024*1024) throw new Error(file+' excede 25 MiB')
  mkdirSync(dirname(target),{recursive:true})
  writeFileSync(target,content)
}

if(web){
  // dist es exclusivamente una salida generada. Eliminar restos entre compilaciones.
  if(existsSync(output)){
    if(!lstatSync(output).isDirectory() || dirname(output)!==process.cwd()) throw new Error('Directorio dist no válido')
    rmSync(output,{recursive:true})
  }
  for(const file of assets) save(file,resource(file))
  for(const [file,text] of Object.entries(searchFiles(origin))) save(file,text)
  save('404.html',notFound())
  save('_headers',`/*
  Referrer-Policy: strict-origin-when-cross-origin
  X-Content-Type-Options: nosniff
  Permissions-Policy: camera=(), microphone=(), geolocation=()
${origin?'':'  X-Robots-Tag: noindex, nofollow\n'}`)
}

for(const [file,render] of [
  [routes.home,landing], [routes.stay,()=>formPage(true)], [routes.event,()=>formPage(false)]
]){
  const html=render()
  save(file,web ? html.replace(/href="([^"]*\/)index\.html(?=["#?])/g,'href="$1') : html)
  console.log(join(web?'dist':'.',file))
}
