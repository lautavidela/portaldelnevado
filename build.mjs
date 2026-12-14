// Ejecutar con Node.js. No se necesitan dependencias para generar el sitio.
import {mkdirSync, writeFileSync, readFileSync} from 'node:fs'
import {dirname} from 'node:path'
import {routes} from './src/content.mjs'
import {landing} from './src/landing.mjs'
import {formPage} from './src/forms.mjs'

for(const [file,render] of [
  [routes.home,landing], [routes.stay,()=>formPage(true)], [routes.event,()=>formPage(false)]
]){
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,render())
  console.log(file)
}
// Las portadas de la primera etapa se conservan solo como material de archivo.
for(const file of ['experiencia.html','eventos.html']){
  try {
    const source=readFileSync(file,'utf8')
    if(!source.includes('name="robots"')) writeFileSync(file,source.replace('<head>','<head>\n  <meta name="robots" content="noindex,nofollow">'))
  }catch(e){if(e.code!=='ENOENT') throw e}
}
