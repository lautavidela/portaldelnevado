// Ejecutar con Node.js. No se necesitan dependencias para generar el sitio.
import {cpSync, mkdirSync, writeFileSync, readFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {routes} from './src/content.mjs'
import {landing} from './src/landing.mjs'
import {formPage} from './src/forms.mjs'

const cloudflare = process.argv.includes('--cloudflare')
const output = cloudflare ? 'dist' : '.'

for(const [file,render] of [
  [routes.home,landing], [routes.stay,()=>formPage(true)], [routes.event,()=>formPage(false)]
]){
  const target = join(output,file)
  mkdirSync(dirname(target),{recursive:true})
  writeFileSync(target,render())
  console.log(target)
}

if(cloudflare){
  // Solo el sitio vigente. Los ZIP de entrega y el código fuente quedan fuera de dist.
  cpSync('assets',join(output,'assets'),{
    recursive:true,
    filter: path => path !== join('assets','portal.js') && !/\.zip$/i.test(path)
  })
}else{
  // Las portadas de la primera etapa se conservan solo como material de archivo.
  for(const file of ['experiencia.html','eventos.html']){
    try {
      const source=readFileSync(file,'utf8')
      if(!source.includes('name="robots"')) writeFileSync(file,source.replace('<head>','<head>\n  <meta name="robots" content="noindex,nofollow">'))
    }catch(e){if(e.code!=='ENOENT') throw e}
  }
}
