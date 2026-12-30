import {readFileSync} from 'node:fs'
import {images,place,mobileCover} from './content.mjs'
import {moments,button} from './layout.mjs'
import {share} from './seo.mjs'

// Lista cerrada. Una carpeta de originales o un archivo de trabajo nunca se publica por arrastre.
export const assets = new Set([
  place.logo, share, mobileCover, 'assets/apple-touch-icon.png','assets/favicon.svg',
  ...['portal.css','sitio.css','sitio.js','consulta.css','consulta.js',
    'motion/motion.js','motion/motion.css','moments/lib.js','moments/moments.js',
    ...moments.flatMap(id=>['css','js'].map(ext=>`moments/${id}/moment.${ext}`)),
    'fonts/work-sans-latin-wght-normal.woff2','fonts/work-sans-LICENSE.txt',
    'fonts/cormorant-garamond-latin-400-normal.woff2','fonts/cormorant-garamond-latin-400-italic.woff2',
    'fonts/cormorant-garamond-LICENSE.txt',
  ].map(file=>'assets/'+file),
  ...Object.values(images).flatMap(({src,small,full})=>[src,small,full].filter(Boolean)),
])

export function resource(path){
  const file=readFileSync(path)
  if(/assets\/(motion|moments)\//.test(path)){
    // Se conservan licencias y se omiten comentarios de uso de la biblioteca en la distribución.
    return file.toString('utf8').replace(/\/\*(?![!*]|[^*]*@license)[\s\S]*?\*\//g,'').replace(/^\s*\/\/.*$/gm,'')
  }
  return file
}

export function notFound(){
  return `<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>Página no encontrada | ${place.name}</title>
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/portal.css">
  <style>
    body { background:var(--pine) }
    main { display:grid; min-height:100svh; text-align:center; padding:32px; place-content:center; justify-items:center; gap:28px }
    h1 { font-size:clamp(48px,7vw,116px) }
  </style>
</head>
<body>
  <main>
    <img src="/${place.logo}" alt="${place.name}" width="144" height="45">
    <h1>No encontramos <em>esta página</em></h1>
    <p>Volvé al inicio para conocer los domos o consultar por un evento.</p>
    ${button('/','Volver al inicio')}
  </main>
</body>
</html>
`
}
