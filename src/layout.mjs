// Regenerar con "node build.mjs". Los HTML resultantes funcionan incluso desde file://.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import {metadata, publicOrigin} from './seo.mjs'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const read = file => readFileSync(file, 'utf8')
export const web = process.argv.includes('--cloudflare')
export const origin = web ? publicOrigin(process.env) : ''
const eagle = read('assets/aguila.svg')
  .replace('fill="white"', 'fill="currentColor" aria-hidden="true"')
  .replace('stroke="white"', 'stroke="currentColor"')
  .replace(/  <title>.*?<\/title>/, '')

const paths = {
  arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
  external: '<path d="M5 19 19 5M5 5h14v14"/>',
  pin: '<path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.9"/>',
  instagram: '<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.2"/><circle cx="12" cy="12" r="4.5"/><circle fill="currentColor" stroke="none" cx="17.7" cy="6.3" r="1.18"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  expand: '<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
}
function icon(name) {
  return `<svg class="icon icon-${name}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`
}
const sun = `<svg class="sun" aria-hidden="true" viewBox="0 0 128 53" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.35">
  <path d="M2 42h124M47 42a17 17 0 0 1 34 0M43 47h42M55 52h18"/>
  ${Array.from({length:17}, (_,i) => `<path d="M64 19V${i%2 ? 12 : 4}" transform="rotate(${i*10-80} 64 42)"/>`).join('')}
</svg>`

import { place, images } from './content.mjs'
export { icon, eagle, sun }
export const external = 'target="_blank" rel="noopener noreferrer"'
export const brand = href => `<a class="brand" href="${href}" aria-label="${place.name}, inicio">${eagle}<span>${place.name}</span></a>`
export const link = (href, label, extra='') =>
  `<a href="${href}" class="text-link" ${extra}>${label} ${icon(extra ? 'external':'arrow')}</a>`
export const button = (href, label) => `<a class="btn btn--primary" href="${href}">${label} ${icon('arrow')}</a>`
const sizes = JSON.parse(read('src/sizes.json'))

export function photo(key, width='100vw', path='', priority=false) {
  const {src,alt,small:thumb, size, crop} = images[key]
  const [w,h] = size || sizes[key]
  const small = width ? `srcset="${path+thumb} 560w, ${path+src} ${w}w" sizes="${width}"` : ''
  return `<img src="${path+src}" ${small} alt="${alt}" width="${w}" height="${h}" data-subject="${key}"${crop ? ` data-crop style="${crop}"` : ''} ${priority?'fetchpriority="high"':'loading="lazy" decoding="async"'}>`
}
export const moments = ['word-highlight','photo-chapters']
export function head(form='') {
  const prefix = form ? '../assets/' : 'assets/'
  const css = ['portal', ...(form ? ['consulta'] : ['motion/motion',...moments.map(k=>'moments/'+k+'/moment'),'sitio'])]
  return `<!doctype html>
<html lang="es-AR" data-type="place" data-radius="soft" data-buttons="arrow" data-page="${form || 'domos'}"${form?'':' data-motion'}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  ${metadata(form,origin)}
  <meta name="theme-color" content="${form?'#f6f2e7':'#344b5b'}">
  <meta name="page-type" content="place">
  <meta name="page-kind" content="place">
  <meta name="site-kind" content="other">
  <link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" sizes="180x180" href="${prefix}apple-touch-icon.png">
  <link rel="preload" href="${prefix}fonts/cormorant-garamond-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${prefix}fonts/cormorant-garamond-latin-400-italic.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${prefix}fonts/work-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  ${css.map(file=>`<link rel="stylesheet" href="${prefix}${file}.css">`).join('\n  ')}
  ${form ? '' : `<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>`}
  <script src="${prefix}${form?'consulta':'sitio'}.js" defer></script>
</head>`
}

// Los módulos externos no se pueden importar por file:// en Chromium.
const inline = file => 'data:text/javascript;base64,'+readFileSync('assets/moments/'+file+'.js').toString('base64')
export function choreography(){
  if(web) return `<script type="module" src="assets/motion/motion.js"></script>
  <script type="module" src="assets/moments/moments.js"></script>`
  const motion = read('assets/motion/motion.js').replaceAll('</script>', '<\\/script>')
  return `<script type="module">${motion}</script>
  <script type="module">
    if(location.protocol==='file:'){
      const lib = await import('${inline('lib')}')
      const modules = ${JSON.stringify(Object.fromEntries(moments.map(k=>[k,inline(k+'/moment')])))}
      for(const [name,url] of Object.entries(modules)){
        const init = (await import(url)).default
        init(document.querySelector('[data-moment="'+name+'"]'),{},lib)
      }
    } else await import('./assets/moments/moments.js')
  </script>`
}

