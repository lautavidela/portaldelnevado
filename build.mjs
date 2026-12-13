// Regenerar con "node build.mjs". Los HTML resultantes funcionan incluso desde file://.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const read = file => readFileSync(file, 'utf8')
// Protect the inline module (also used over file://) from HTML in the kit's comments.
const motion = read('assets/motion/motion.js').replaceAll('</script>', '<\\/script>')
const eagle = read('assets/aguila.svg')
  .replace('fill="white"', 'fill="currentColor" aria-hidden="true"')
  .replace(/<title>.*?<\/title>/, '')

const instagram = 'https://www.instagram.com/portaldelnevado/?hl=es-la'
const map = 'https://maps.app.goo.gl/VaCGqZ18xbXiaKGYA'
const whatsapp = 'https://wa.me/5492625668100?text='
const stay = whatsapp + encodeURIComponent('¡Hola, Portal del Nevado! Quisiera consultar disponibilidad para alojarme en un domo.')
const event = whatsapp + encodeURIComponent('¡Hola, Portal del Nevado! Quisiera consultar fechas para un evento y coordinar una visita al salón.')
const external = 'target="_blank" rel="noopener noreferrer"'
const pages = [
  {
    id: 'domos', file: 'index.html', nav: 'Domos', name: 'Escape en los Domos',
    title: 'Portal <em>del</em> Nevado',
    lead: 'Domos geodésicos y salón de eventos',
    description: 'Hospedate en un domo entre árboles o celebrá en nuestro salón de eventos en General Alvear, Mendoza.',
    cover: 'escape', cta: 'Conocé los domos', start: 'interior',
    contact: 'Reservar', url: stay, theme: '#344b5b',
  },
  {
    id: 'experiencia', file: 'experiencia.html', nav: 'Experiencia', name: 'Experiencia Portal del Nevado',
    title: 'Una pausa <em>en Mendoza</em>',
    lead: 'Despertá en un domo, pasá la tarde entre la piscina y el jacuzzi o reunite con los tuyos en el salón de eventos.',
    description: 'Conocé los domos de Portal del Nevado, la piscina, el jacuzzi al aire libre y el salón de eventos.',
    cta: 'Recorré el complejo', start: 'agua',
    contact: 'Reservar', url: stay, theme: '#f6f2e7',
  },
  {
    id: 'eventos', file: 'eventos.html', nav: 'Eventos', name: 'Celebraciones Memorables',
    title: 'Celebrá <em>a tu manera</em>',
    lead: 'Un salón para tu boda, tu cumpleaños o el brindis de tu equipo. Y domos para quedarte después de la fiesta.',
    description: 'Organizá tu celebración o encuentro de empresa en Portal del Nevado, con salón de eventos y domos en General Alvear.',
    cover: 'celebrar', cta: 'Conocé el salón', start: 'salon',
    contact: 'Consultar fecha', url: event, theme: '#3c221e',
  },
]

const gallery = {
  escape: ['Los domos', 'Domos geodésicos entre árboles al atardecer', 'Alojate en el parque de Portal del Nevado, con cochera y un sector de parrilla al aire libre.'],
  interior: ['Dentro del domo', 'Cama junto al ventanal triangular de un domo', 'Los ventanales dan al parque. Adentro tenés cama matrimonial, cocina y wifi gratuito.'],
  agua: ['La piscina', 'Piscina al aire libre frente a los domos', 'Desde el agua se ven los domos, el césped y la sombra de los árboles.'],
  jacuzzi: ['El jacuzzi', 'Jacuzzi junto a las reposeras de madera', 'Un baño al aire libre y un rato al sol en las reposeras de madera.'],
  celebrar: ['Celebraciones', 'Mesa de boda con flores y luces cálidas', 'Del brindis de tu boda a las velitas de un cumpleaños. Consultá por tu fiesta de 15, bautismo o encuentro familiar.'],
  salon: ['Salón de eventos', 'Salón de eventos con mesas preparadas para recibir invitados', 'Organizá tu boda, fiesta de 15, cumpleaños o bautismo. También recibimos reuniones, capacitaciones y festejos empresariales.'],
}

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

function photo(key, className = '') {
  const [w,h] = key === 'escape' ? [1586,992] : ['celebrar','salon'].includes(key) ? [1536,1024] : [1122,1402]
  const sizes = w < h ? `srcset="assets/fotos/${key}-650.webp 650w, assets/fotos/${key}.webp 1122w" sizes="(max-width: 700px) 40vw, 31vw"` : ''
  return `<img ${className ? 'class="' + className + '" data-depth="1"' : ''} src="assets/fotos/${key}.webp" ${sizes} width="${w}" height="${h}" data-source="illustration" data-subject="${key}" alt="${gallery[key][1]}" fetchpriority="high">`
}

function scenery(page) {
  if (page.cover) return `<picture class="landscape">${photo(page.cover, 'hero__bg')}</picture>`
  return `<div class="windows" data-enter-media>
    ${['agua','interior','jacuzzi'].map((key,i) => `<button class="window window--${key} m-zoom" data-depth="${[1,-1,1.6][i]}" type="button" data-photo="${key}" aria-label="Ampliar foto. ${gallery[key][0]}">
      ${photo(key)}${icon('expand')}
    </button>`).join('')}
  </div>`
}
function navigation(page) {
  return pages.map(p => `<a class="nav__link" href="${p.file}" ${page === p ? 'aria-current="page"' : ''}>${p.nav}</a>`).join('') +
    `<button type="button" class="nav__link" data-photo="${page.cover || 'agua'}" aria-haspopup="dialog">Galería</button>`
}

function pageHtml(page, i) {
  const link = dir => {
    const other = pages[(i + dir + pages.length) % pages.length]
    const label = `Propuesta ${dir === 1 ? 'siguiente' : 'anterior'}. ${other.name}`
    return `<a aria-label="${label}" title="${label}" rel="${dir === 1 ? 'next' : 'prev'}" class="round" href="${other.file}">${icon('arrow')}</a>`
  }
  const social = `<a class="social" href="${instagram}" ${external} aria-label="Instagram de Portal del Nevado">${icon('instagram')}</a>`
  const label = page.id === 'eventos' ? '<span>Consultar<span class="date-label"> fecha</span></span>' : page.contact
  const book = `<a class="btn contact" href="${page.url}" ${external} aria-label="${page.contact} por WhatsApp">${label} ${icon('external')}</a>`
  return `<!doctype html>
<html lang="es-AR" data-type="place" data-radius="soft" data-buttons="arrow" data-motion data-page="${page.id}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Portal del Nevado · ${page.name} · General Alvear, Mendoza</title>
  <meta name="description" content="${page.description}">
  <meta name="theme-color" content="${page.theme}">
  <meta name="page-type" content="place">
  <meta name="page-kind" content="place">
  <meta name="site-kind" content="other">
  <meta property="og:title" content="Portal del Nevado · ${page.name}">
  <meta property="og:description" content="${page.description}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/compartir/${page.id}.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/aguila.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/work-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/motion/motion.css">
  <link rel="stylesheet" href="assets/portal.css">
  <script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
  <script src="assets/portal.js" defer></script>
</head>
<body>
  <!-- Etapa 1 · place · moss-sand, arrow, name. Alcance y variantes en docs/direcciones.md -->
  <header class="nav">
    <div class="wrap nav__bar">
      <a class="skip-link" href="#top">Saltar al contenido</a>
      <a class="brand" href="index.html" aria-label="Portal del Nevado, inicio">${eagle}<span>Portal del Nevado</span></a>
      <nav class="nav__links" aria-label="Principal">${navigation(page)}</nav>
      <div class="actions">${social}${book}
        <button class="nav__toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu">${icon('menu')}</button>
      </div>
    </div>
  </header>
  <main id="top" tabindex="-1">
    <section class="hero hero--place ${page.id}" data-enter aria-labelledby="heading">
      ${scenery(page)}
      <div class="wrap">
        <div class="hero-text">
          ${page.id !== 'eventos' ? sun : ''}
          <h1 id="heading"${page.id === 'eventos' ? ' data-enter-whole' : ''}>${page.title}</h1>
          <p class="hero__lead">${page.lead}</p>
          <div class="btn-row"><button type="button" aria-haspopup="dialog" data-photo="${page.start}" class="btn btn--primary">${page.cta} ${icon('arrow')}</button></div>
        </div>
        <div class="edge">
          <a class="location" href="${map}" ${external} title="Alem Norte 1420, General Alvear, Mendoza · Google Maps" aria-label="General Alvear, Mendoza. Ver Alem Norte 1420 en Google Maps">${icon('pin')}<span>General Alvear, Mendoza</span></a>
          <nav class="compare" aria-label="Comparar propuestas">
            <span class="count" aria-label="Propuesta ${i+1} de 3. ${page.name}">0${i+1}<span class="progress" style="--step: ${i+1}"></span>03</span>
            ${link(-1)}${link(1)}
          </nav>
        </div>
      </div>
    </section>
  </main>
  <dialog id="menu" aria-label="Menú">
    <button type="button" class="round close" data-close aria-label="Cerrar menú">${icon('close')}</button>
    <nav aria-label="Principal móvil">${navigation(page)}</nav>
    <div class="menu-contact">${social}<a href="tel:+5492625668100">2625-668100</a></div>
    <a class="address" href="${map}" ${external}>Alem Norte 1420, General Alvear, Mendoza ${icon('external')}</a>
  </dialog>
  <dialog id="gallery" aria-labelledby="gallery-title">
    <button type="button" class="round close" data-close aria-label="Cerrar galería">${icon('close')}</button>
    <div class="gallery-body">
      <div class="viewer" data-viewer></div>
      <div class="info">
        <div aria-live="polite" aria-atomic="true"><h2 id="gallery-title"></h2><p id="detail"></p></div>
        <div class="choices" role="group" aria-label="Fotos del complejo">
          ${Object.entries(gallery).map(([key,[label,alt,copy]])=>`<button class="m-zoom" type="button" data-key="${key}" data-alt="${alt}" data-description="${copy}" aria-label="${label}" aria-pressed="false"></button>`).join('')}
        </div>
        <a class="btn btn--primary" id="inquiry" data-stay="${stay}" data-event="${event}" href="${page.url}" ${external}><span>Consultar disponibilidad</span> ${icon('external')}</a>
        <a class="phone" href="tel:+5492625668100">Llamar al 2625-668100</a>
      </div>
    </div>
  </dialog>
  <!-- Módulo integrado para que la entrada funcione al abrir el archivo sin servidor. -->
  <script type="module">${motion}</script>
</body>
</html>
`
}
pages.forEach((page,i) => writeFileSync(page.file, pageHtml(page,i)))

