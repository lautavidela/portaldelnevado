import {place, routes} from './content.mjs'

export function publicOrigin(env) {
  if(env.SITE_ENV !== 'production') return ''
  const raw = env.SITE_URL?.trim()
  if(!raw) throw new Error('Falta SITE_URL para el sitio de producción.')
  const url = new URL(raw)
  if(url.protocol !== 'https:' || !url.hostname.includes('.') || url.port ||
     url.username || url.password || url.pathname !== '/' || url.search || url.hash ||
     /(^|\.)(localhost|local|invalid|test|example|workers\.dev|pages\.dev)$|^(\d+\.){3}\d+$/.test(url.hostname)) {
    throw new Error('SITE_URL debe ser el origen HTTPS del dominio definitivo, sin ruta ni parámetros.')
  }
  return url.origin
}

export const webPath = file => '/'+file.replace(/index\.html$/,'')
export const share = 'assets/compartir/portal.png'
const shareAlt = `${place.name} · ${place.lead} en ${place.city}`

export function metadata(page, origin) {
  const home = !page
  const [file,title,description] = home
    ? [routes.home, `${place.name} | Domos y eventos en General Alvear`,
       `Descubrí ${place.name} en ${place.city}. Domos geodésicos y salón de eventos en un entorno natural. Consultá disponibilidad y planificá tu visita.`]
    : page === 'estadia'
    ? [routes.stay, `Estadía en domos en General Alvear | ${place.name}`, place.stayNote]
    : [routes.event, `Salón de eventos en General Alvear | ${place.name}`, place.eventNote]
  const image = (origin ? origin+'/' : home ? '' : '../')+share
  const url = origin+webPath(file)
  const entity = {
    '@context':'https://schema.org', '@type':'LodgingBusiness',
    name:place.name, description:place.lead, telephone:'+'+place.mobile,
    address:{'@type':'PostalAddress',streetAddress:place.street,addressLocality:'General Alvear',addressRegion:'Mendoza',addressCountry:'AR'},
    hasMap:place.maps, sameAs:[place.instagram],
    ...(origin && {url:origin+'/',logo:origin+'/assets/apple-touch-icon.png'}),
  }
  return `<title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="${origin?'index,follow':'noindex,nofollow'}">
  <meta name="application-name" content="${place.name}">
  <meta name="apple-mobile-web-app-title" content="${place.name}">${origin?`
  <link rel="canonical" href="${url}">
  <meta property="og:url" content="${url}">`:''}
  <meta property="og:site_name" content="${place.name}">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${shareAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${shareAlt}">${home?`
  <script type="application/ld+json">${JSON.stringify(entity).replaceAll('<','\\u003c')}</script>`:''}`
}

export function searchFiles(origin){
  if(!origin) return {'robots.txt':'User-agent: *\nDisallow: /\n'}
  const entries = Object.values(routes).map(file=>`  <url><loc>${origin+webPath(file)}</loc></url>`)
  return {
    'robots.txt':`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
    'sitemap.xml':`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`,
  }
}
