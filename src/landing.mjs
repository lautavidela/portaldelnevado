import {place, contact, navigation, routes, services, filters, gallery, images, mobileCover, slides, spaces, reviews, events} from './content.mjs'
import {head, icon, external, brand, button, link, eagle, sun, photo, choreography} from './layout.mjs'

// Cada copia del sello tiene su propia referencia SVG en el documento.
const seal = name => eagle.replaceAll('"ala"', '"ala-'+name+'"').replaceAll('"#ala"', '"#ala-'+name+'"')
const nav = Object.entries(navigation).map(([id,label])=>`<a class="nav__link" href="#${id}">${label}</a>`).join('')
const social = `<a class="social" href="${place.instagram}" ${external} aria-label="Instagram de ${place.name}">${icon('instagram')}</a>`
const address = `${place.street}, ${place.city}`
const phone = `<a href="tel:+${place.mobile}">${place.phone}</a>`
const close = label => `<button class="round close" data-close aria-label="Cerrar ${label}">${icon('close')}</button>`
const arrows = noun => ['prev','next'].map((dir,i)=>`<button class="round" rel="${dir}" aria-label="${noun} ${i?'siguiente':'anterior'}">${icon('arrow')}</button>`).join('')
const masthead = `<header class="nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#domos">Saltar al alojamiento</a>
    ${brand('#top')}
    <nav class="nav__links" aria-label="Principal">${nav}</nav>
    <div class="actions">${social}
      <a class="btn contact" href="${routes.stay}">Reservar ${icon('external')}</a>
      <button class="nav__toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu">${icon('menu')}</button>
    </div>
  </div>
</header>
<dialog id="menu" aria-label="Menú">
  ${close('menú')}
  <nav aria-label="Principal móvil">${nav}</nav>
  <a class="btn btn--primary" href="${routes.event}">Consultar evento ${icon('arrow')}</a>
  <div class="menu-contact">${social}${phone}</div>
  <a class="address" href="${place.maps}" ${external}>${address} ${icon('external')}</a>
</dialog>`

const hero = `<section class="hero hero--place domos" data-enter aria-labelledby="heading" aria-roledescription="carrusel">
  <picture class="landscape"><source media="(max-width:700px)" srcset="${mobileCover}">${photo(slides[0][0],'','',true).replace('<img ','<img class="hero__bg" data-depth="1" ')}</picture>
  <div class="wrap">
    <div class="hero-text">
      ${sun}
      <h1 id="heading">Portal <em>del</em> Nevado</h1>
      <p class="hero__lead" aria-live="polite">${place.lead}</p>
      <div class="btn-row">${button(slides[0][3],slides[0][2])}</div>
    </div>
    <div class="edge">
      <a class="location" href="${place.maps}" ${external} title="${address} · Google Maps" aria-label="${place.city}. Ver ${place.street} en Google Maps">${icon('pin')}<span>${place.city}</span></a>
      <nav class="compare" aria-label="Escenas del complejo">
        <span class="count" role="img" aria-label="Escena 1 de 3">01<span class="progress" style="--step:1"></span>03</span>
        ${arrows('Escena')}
      </nav>
    </div>
  </div>
</section>`

const intro = `<section class="section statement paper" data-moment="word-highlight">
  <div class="wrap">
    <div class="portrait grove">${photo('presentacion-parque','(max-width:700px) max(88vw, 340px), 40vw')}</div>
    <div class="invitation">
      <div class="seal">${seal('intro')}</div>
      <h2>Un lugar para <em>desconectar</em></h2>
      <p class="mo-wh__text">Abrí las cortinas del domo. Hay tiempo para un mate en el parque, una tarde de piscina o una mesa larga para <strong>celebrar juntos.</strong></p>
    </div>
    <div class="portrait table">${photo('presentacion-05','(max-width:700px) 42vw, 20vw')}</div>
  </div>
</section>`

const accommodation = `<section class="section paper lodging" id="domos" aria-labelledby="sleep">
  <div class="wrap">
    <div class="title-row">
      <h2 id="sleep">Dormí <em>diferente</em></h2>
      <div class="space-tabs" role="group" aria-label="Vistas del domo">${spaces.map(([label],i)=>`<button aria-pressed="${!i}" aria-controls="vista" data-view="${i}">${label}</button>`).join('')}</div>
    </div>
    <div id="vista">
      <figure class="room">${photo(spaces[0][1],'(max-width:700px) 135vw, max(55vw, 865px)')}</figure>
      <div class="details">
        <div aria-live="polite" aria-atomic="true"><h3>${spaces[0][2]}</h3><p>${spaces[0][3]}</p></div>
        <dl id="comodidades">
          <dt>En el domo</dt><dd>${services.unit.join(' · ')}</dd>
          <dt>En el complejo</dt><dd>${services.shared.join(' · ')}</dd>
        </dl>
        <div class="room-actions">${button(routes.stay,'Consultá disponibilidad')}${link('#recorrido','Conocé el interior')}</div>
      </div>
    </div>
  </div>
</section>`

const portal = `<section class="section crossing" id="recorrido" aria-labelledby="portal">
  <div class="approach">${photo('puerta','')}</div>
  <div class="threshold">${photo('interior','max(100vw, 74svh)')}</div>
  <div class="cross-info">
    <h2 id="portal">Entrá al <em>domo</em></h2>
    <button class="btn btn--primary" id="enter" aria-expanded="false" aria-controls="inside">Entrá al domo ${icon('arrow')}</button>
    <div id="inside" hidden>${button(routes.stay,'Consultá disponibilidad')}${link('#comodidades','Ver comodidades')}</div>
    <p class="disclosure">Dos vistas del domo, desde el exterior y el interior</p>
  </div>
  <noscript>${link(routes.stay,'Consultá disponibilidad')}</noscript>
</section>`

const escapeText = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const score = value => value.toLocaleString('es-AR')
// El promedio define la tira de estrellas que reutilizan las valoraciones individuales.
const starRow = Array.from({length:5},(_,i)=>`<path transform="translate(${i*24+2})" d="M10 0l3 6.6 7 1-5.1 5 1.2 7L10 16.2l-6.1 3.4 1.2-7-5.1-5 7-1Z"/>`).join('')
function stars(value,summary=false){
  const label = summary ? 'aria-hidden="true"' : `role="img" aria-label="${score(value)} de 5 estrellas"`
  const defs = summary ? `<defs><g id="estrellas">${starRow}</g></defs>` : ''
  return `<svg class="stars" viewBox="0 0 120 20" fill="currentColor" ${label}>${defs}
    <use href="#estrellas" opacity=".25"/>
    <svg width="${value*24}" height="20" overflow="hidden"><use href="#estrellas"/></svg>
  </svg>`
}
const selected = reviews.selection.length
const experience = `<section class="section paper book" id="experiencia" aria-labelledby="visits">
  <div class="wrap">
    <div class="book-average">
      ${sun}
      <div class="book-score"><span>${score(reviews.average)}</span> de 5</div>
      ${stars(reviews.average,true)}
      <p>${reviews.total} opiniones en Google</p>
    </div>
    <div class="book-copy">
      <h2 id="visits">Libro de <em>visitas</em></h2>
      <div class="book-pages" aria-live="polite" aria-atomic="true">
        ${reviews.selection.map(([author,value,quote],i)=>`<figure aria-hidden="${i!==0}" aria-label="Reseña ${i+1} de ${selected} seleccionadas">
          <blockquote>“${escapeText(quote)}”</blockquote>
          <figcaption><span>${escapeText(author)}</span>${stars(value)}</figcaption>
        </figure>`).join('\n        ')}
      </div>
      <div class="book-row">
        <div class="compare" role="group" aria-label="Recorrer reseñas seleccionadas" hidden>
          <span class="count" aria-hidden="true">01<span class="progress" style="--step:1;--total:${selected}"></span>${String(selected).padStart(2,'0')}</span>
          ${arrows('Reseña')}
        </div>
        ${link(reviews.url,'Ver reseñas en Google Maps',external)}
      </div>
      ${link(routes.stay,'Consultá tu estadía')}
    </div>
  </div>
</section>`

const celebration = `<section class="section banquet" id="eventos" aria-labelledby="salon">
  ${photo('jardin','')}
  <div class="wrap">
    ${sun}
    <h2 id="salon">Momentos <span>que quedan</span> <em>para siempre</em></h2>
    <p>Recibí a tus invitados en el parque y seguí la fiesta en el salón. Celebrá con tu familia, tus amigos o tu equipo de trabajo.</p>
    ${button(routes.event,'Consultá por tu evento')}
    ${link('#celebraciones','Ver tipos de eventos')}
  </div>
</section>`

const types = `<section class="section paper parties" id="celebraciones" aria-labelledby="fiesta">
  <div class="wrap">
    <h2 id="fiesta">Cada celebración <em>tiene su lugar</em></h2>
    <div class="occasions" role="group" aria-label="Tipo de evento">
      ${events.map(([slug,label],i)=>`<button data-event="${slug}" aria-pressed="${!i}" aria-controls="occasion">${label} ${icon('arrow')}</button>`).join('')}
    </div>
    <div id="occasion">
      <figure>${photo(events[0][3],'(max-width:700px) 135vw, max(57vw, 540px)')}</figure>
      <p aria-live="polite">${events[0][4]}</p>
      ${link(routes.event+'?tipo='+events[0][0],'Consultar por este evento')}
    </div>
  </div>
</section>`

// El ancho de descarga debe cubrir también el alto de los recortes verticales.
const tileSizes = index => {
  const columns = [64, 72, 71, 46, 44, 90]
  return '(max-width:700px) max(96vw, 400px), '+columns[index%6]+'vw'
}
const collection = `<section class="section paper collection" id="galeria" aria-labelledby="photos">
  <div class="wrap">
    <div class="title-row">
      <h2 id="photos">Descubrí <em>nuestro refugio</em></h2>
      ${link(place.instagram,'Ver Instagram',external)}
    </div>
    <div class="filters" role="group" aria-label="Filtrar imágenes">
      ${Object.entries(filters).map(([key,label])=>`<button data-filter="${key}" aria-pressed="${key==='todas'}">${label}</button>`).join('')}
    </div>
    <div class="mosaic">
      ${Object.keys(gallery).map((k,i)=>`<button data-key="${k}" aria-haspopup="dialog" aria-label="Ampliar imagen. ${gallery[k].alt}">${photo(k, tileSizes(i))}${icon('expand')}</button>`).join('')}
    </div>
    <div class="collection-bottom"><p class="disclosure">${place.notice}</p>
      <span aria-live="polite" id="quantity"></span>
      <button id="more" class="text-link" hidden>Ver más imágenes ${icon('arrow')}</button>
    </div>
  </div>
</section>`
const lightbox = `<dialog id="photos-dialog" aria-label="Galería de imágenes">
  ${close('galería')}
  <div class="enlargement"></div>
  <div class="film"><div aria-live="polite" aria-atomic="true"><p></p><small></small></div>
    <div class="compare">${arrows('Imagen')}</div>
  </div>
</dialog>`

const choice = `<section class="section choice paper" aria-labelledby="choose">
  <h2 id="choose">Tu próxima escapada <em>empieza acá</em></h2>
  <div class="duet">
    <a href="${routes.stay}">${photo('ocaso','(max-width:700px) 100vw, 55vw')}<span>Quiero <em>desconectar</em> ${icon('arrow')}</span></a>
    <a href="${routes.event}">${photo('salon','(max-width:700px) max(100vw, 65svh), 62vw')}<span>Quiero <em>celebrar</em> ${icon('arrow')}</span></a>
  </div>
</section>`

const location = `<section class="section farewell" id="encontranos" aria-labelledby="goodbye">
  <div class="wrap">
    ${seal('cierre')}
    <h2 id="goodbye">Nos vemos en <em>Portal del Nevado</em></h2>
    <p>${place.street}<br>${place.city}, ${place.country}</p>
    <div><a class="btn btn--primary" href="${place.maps}" ${external}>Cómo llegar ${icon('external')}</a> ${link(contact(),'WhatsApp',external)}</div>
  </div>
</section>`

const footer = `<footer>
  <div class="wrap">
    <div class="signature">${brand('#top').replace(eagle,seal('pie'))}<p>${place.category}</p></div>
    <nav aria-label="Al pie">${nav}</nav>
    <div>${link(routes.stay,'Consultar estadía')}${link(routes.event,'Consultar evento')}</div>
    <address>
      <a href="${place.maps}" ${external}>${place.street}<br>${place.city}, ${place.country}<br>Google Maps ${icon('external')}</a>
      ${phone}
    </address>
    <div class="colophon">
      <p>© <span id="year" data-zone="${place.zone}">${new Intl.DateTimeFormat('es-AR',{timeZone:place.zone,year:'numeric'}).format()}</span> ${place.name}. Todos los derechos reservados.</p>${link(place.instagram,'Instagram',external)}${link(contact(),'WhatsApp',external)}
    </div>
  </div>
</footer>`
export function landing(){
  const keys = [...slides.map(s=>s[0]), ...events.map(e=>e[3])]
  const dynamic = Object.fromEntries(keys.map(k=>[k,images[k]]))
  const data = JSON.stringify({gallery, dynamic, mobileCover, slides, spaces, events}).replaceAll('<','\\u003c')
  return `${head()}
<body>
  ${masthead}
  <main id="top" tabindex="-1">
    ${[hero,intro,accommodation,portal,experience,celebration,types,collection,choice,location].join('\n    ')}
  </main>
  ${footer}
  ${lightbox}
  <script type="application/json" id="catalog">${data}</script>
  ${choreography()}
</body>
</html>
`
}
