import {readFileSync} from 'node:fs'

const selection = JSON.parse(readFileSync(new URL('./seleccion.json',import.meta.url),'utf8'))

export const place = {
  name: 'Portal del Nevado', category: 'Complejo turístico y salón de eventos',
  lead: 'Domos geodésicos y salón de eventos',
  street: 'Alem Norte 1420', city: 'General Alvear, Mendoza', country: 'Argentina',
  mobile: '5492625668100',
  get phone() { return this.mobile.slice(3,7)+'-'+this.mobile.slice(7) },
  get whatsapp() { return 'https://wa.me/' + this.mobile },
  instagram: 'https://www.instagram.com/portaldelnevado/',
  maps: 'https://maps.app.goo.gl/VaCGqZ18xbXiaKGYA',
  logo: 'assets/aguila.svg', zone: 'America/Argentina/Mendoza',
  notice: 'Fotografías de Portal del Nevado, General Alvear.',
  stayNote: 'Elegí las fechas y contanos cuántos vienen. Te respondemos con la disponibilidad y las tarifas.',
  eventNote: 'Elegí el tipo de encuentro e indicá cuántos invitados esperás. Te orientamos sobre fechas, capacidad y presupuesto.',
}
export function contact(intent='general') {
  const message = {
    general:'Me gustaría hacerles una consulta sobre el complejo.',
    stay:'Quisiera consultar disponibilidad y tarifas para alojarme en los domos.',
    event:'Me gustaría recibir información sobre el salón de eventos.',
  }[intent]
  return place.whatsapp+'?text='+encodeURIComponent(`¡Hola, ${place.name}! ${message}`)
}
export const routes = {
  stay: 'reservar/index.html', event: 'eventos/index.html', home: 'index.html',
}
export const navigation = {domos:'Domos', experiencia:'Experiencia', eventos:'Eventos', galeria:'Galería'}
export const services = {
  unit: ['Cama matrimonial', 'Cocina'],
  shared: ['Wifi gratuito', 'Cochera', 'Piscina', 'Jacuzzi'],
}
export const filters = {
  todas:'Todas', domos:'Domos', interior:'Interiores', agua:'Piscina y descanso',
  parque:'Naturaleza', eventos:'Eventos',
}
// Las posiciones aprobadas son independientes, incluso cuando comparten un WebP.
const photos = {
  escape: ['Los dos domos al atardecer bajo el cielo rosado', 'domos'],
  interior: ['Cama y sillones junto a los ventanales triangulares', 'interior domos'],
  'galeria-agua-1': ['Piscina, jacuzzi y reposeras junto al deck', 'agua'],
  'galeria-eventos-1': ['Globos plateados y mesas preparadas en el salón', 'eventos'],
  'galeria-parque-1': ['Sombras largas de los árboles en el césped', 'parque'],
  cocina: ['Mesa junto a la ventana y mesada de la cocina del domo', 'interior domos'],
  jacuzzi: ['Jacuzzi con burbujas en el deck de madera', 'agua'],
  exterior: ['Sendero y fachadas de los domos en el parque', 'domos'],
  'galeria-eventos-2': ['Mesa dulce junto a la ventana del salón', 'eventos'],
  puerta: ['Vista lateral del domo junto al sendero', 'domos'],
  lavabo: ['Lavamanos sobre mesada de madera y espejo circular', 'interior'],
  reflejo: ['Reflejo del techo de paja y los árboles en el agua al atardecer', 'agua'],
  'galeria-eventos-3': ['Mesas vestidas de blanco bajo las luces azules del salón', 'eventos'],
  panorama: ['Senderos del parque entre los domos', 'domos'],
  ocaso: ['Domo y pérgola a la luz del atardecer', 'domos'],
  'galeria-parque-2': ['Pérgola junto al césped y los árboles del parque', 'parque'],
  'galeria-parque-3': ['Últimos rayos de sol entre los árboles del parque', 'parque'],
  'galeria-parque-4': ['Camino entre el césped y los domos al fondo', 'parque'],
}
const garden = 'Luces bajo el techo del espacio exterior al anochecer'
const otherPhotos = {
  jardin: garden,
  salon: 'Salón con mesas largas y globos plateados',
  detalle: 'Globo plateado y centro de mesa en el salón',
  'hero-piscina': photos['galeria-agua-1'][0],
  'hero-eventos': photos['galeria-eventos-3'][0],
  'presentacion-parque': 'Arcoíris sobre el parque y los sauces',
  'presentacion-05': 'Jacuzzi y escalones de madera frente al parque',
  'experiencia-piscina': 'Piscina circular elevada con el parque y el molino de fondo',
  'experiencia-jacuzzi': 'Vista en diagonal del jacuzzi sobre el deck',
  'experiencia-aire': 'Vista panorámica del parque, los senderos y los domos',
  'evento-casamiento': 'Patio iluminado con guirnaldas y sillones blancos',
  'evento-quince': 'Mesas bajo luces azules en el salón decorado',
  'evento-cumple': photos['galeria-eventos-1'][0],
  'evento-bautismo': photos['galeria-eventos-2'][0],
  'evento-capacitacion': garden,
  'evento-reunion': garden,
  'evento-empresa': garden,
}
export const mobileCover = 'assets/escenas/portada-movil.webp'
function image(key,alt,groups) {
  const pick = selection[key]
  const base = pick ? 'assets/seleccion/'+pick.file : 'assets/escenas/'+key
  const frame = ({x,y,zoom},suffix) => `--focus${suffix}:${x}% ${y}%;--scale${suffix}:${zoom/100}`
  return {
    alt, src:base+'-web.webp',
    // Solo las fotos con srcset o mosaico necesitan miniatura.
    ...((groups || key==='salon' || key==='evento-casamiento' || key.startsWith('presentacion-') || key.startsWith('experiencia-')) && {small:base+'-sm.webp'}),
    ...(pick && {size:pick.size, crop:frame(pick.desk,'')+';'+frame(pick.phone,'-mobile')}),
    ...(groups && {groups:groups.split(' '), kind:'Portal del Nevado', full:base+'.webp'}),
  }
}
export const gallery = Object.fromEntries(Object.entries(photos).map(([k,args])=>[k,image(k,...args)]))
export const images = {...gallery,...Object.fromEntries(Object.entries(otherPhotos).map(([k,alt])=>[k,image(k,alt)]))}
export const slides = [
  ['escape',place.lead,'Conocé los domos','#domos'],
  ['hero-piscina','Piscina y descanso entre los árboles','Explorá la experiencia','#experiencia'],
  ['hero-eventos','Un salón para celebrar en General Alvear','Descubrí los eventos','#eventos'],
]
export const spaces = [
  ['Exterior','exterior','La geometría del domo','Un sendero entre los árboles te lleva hasta el domo. Desde los ventanales triangulares se ve el parque.'],
  ['Interior','interior','Despertar con el parque a la vista','Abrí las cortinas y dejá que entre la luz de la mañana. Los ventanales triangulares dan al verde del parque.'],
  ['Cocina','cocina','Tu primera mañana','Prepará el mate en la cocina del domo y elegí dónde tomarlo, junto a la ventana o afuera, con los pies en el pasto.'],
  ['Entorno','panorama','Más allá de la puerta','Salí a caminar por el parque, buscá la sombra de los árboles o acercate a la piscina. Preguntanos qué incluye tu estadía.'],
]
export const chapters = [
  ['La piscina',['experiencia-piscina'],'Subí los escalones del deck para disfrutar del agua. Consultanos por las fechas de la temporada.'],
  ['Jacuzzi y minipiscina',['experiencia-jacuzzi'],'Después de una caminata, disfrutá del jacuzzi o de la minipiscina japonesa de madera. Consultanos por su uso.'],
  ['Al aire libre',['experiencia-aire'],'Mesas de madera, pérgolas y un sector de parrilla para alargar la sobremesa a la sombra.'],
]
export const formEvents = [
  ['casamiento','Casamientos','Casamiento','salon','¿Imaginás la ceremonia en el parque y el brindis en el salón? Contanos cómo te gustaría festejar.'],
  ['quince','Fiestas de 15','Fiesta de 15','detalle','Elegí una fecha para tus quince y coordiná una visita al salón con tu familia.'],
  ['cumple','Cumpleaños','Cumpleaños','jardin','Reuní a tus amigos y a tu familia alrededor de la mesa. Contanos cuántos serían.'],
  ['bautismo','Bautismos','Bautismo','salon','Después del bautismo, compartí una tarde con la familia. Consultá por el salón y el parque.'],
  ['capacitacion','Capacitaciones','Capacitación','salon','Una jornada con tu equipo y una pausa en el parque. Consultá si el espacio se adapta a tu actividad.'],
  ['reunion','Reuniones','Reunión','detalle','¿Cuántos se van a reunir? Contanos qué tenés en mente y vemos juntos cómo organizar el espacio.'],
  ['empresa','Festejos empresariales','Festejo empresarial','jardin','Brindá con tu equipo por el cierre del año o por un aniversario. Consultanos por la fecha que tenés en mente.'],
]
// El JSON solo cambia las categorías de la landing, no las fotos de las consultas.
export const events = formEvents.map(([slug,label,type,,copy])=>[slug,label,type,'evento-'+slug,copy])
export const otherEvent = ['otro','Otro evento','Otro evento','salon']
