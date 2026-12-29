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
  notice: 'Las imágenes son recreaciones digitales. Los espacios pueden variar.',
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
  parque:'Naturaleza', exterior:'Espacios exteriores', eventos:'Eventos',
}
// Las claves de cada foto son estables. Ver docs/recursos.md.
const photos = {
  escape: ['Domos en el parque al atardecer', 'domos parque exterior'],
  interior: ['La cama y los ventanales triangulares del domo', 'interior domos'],
  jacuzzi: ['Jacuzzi exterior junto a las reposeras de madera', 'agua exterior'],
  ceremonia: ['Sillas vestidas para una ceremonia en el parque', 'eventos exterior parque'],
  mesas: ['Mesas de madera bajo el techo del sector semicubierto', 'exterior parque'],
  piscina: ['Vista del parque desde la piscina circular', 'agua parque exterior'],
  puerta: ['Acceso al domo desde el sendero del jardín', 'domos exterior'],
  cocina: ['Cocina del domo con bacha y heladera bajo la mesada', 'interior domos'],
  madera: ['Minipiscina japonesa de madera en el parque', 'agua exterior'],
  agua: ['El domo entre los árboles junto al agua', 'domos parque agua'],
  parrilla: ['Parrilla circular en el jardín', 'exterior'],
  salon: ['Salón con mesas dispuestas para una celebración', 'eventos'],
  celebrar: ['Flores en tonos durazno y copas sobre la mesa', 'eventos'],
  flor: ['Detalle de una flor rosa y mantelería del salón', 'eventos'],
  copas: ['Copas y platos dispuestos para un encuentro', 'eventos'],
}
export const gallery = Object.fromEntries(Object.entries(photos).map(([key,[alt, groups]]) => [key, {
  alt, groups:groups.split(' '), kind:'Recreación digital',
  small:'assets/escenas/'+key+'-sm.webp',
  src: key==='escape'?'assets/fotos/escape.webp':'assets/escenas/'+key+'-web.webp',
  full: ['escape','agua','interior','jacuzzi','salon','celebrar'].includes(key)
    ? 'assets/fotos/'+key+'.webp' : 'assets/escenas/'+key+'.webp',
}]))
export const slides = [
  ['escape',place.lead,'Conocé los domos','#domos'],
  ['piscina','Piscina y descanso entre los árboles','Explorá la experiencia','#experiencia'],
  ['celebrar','Un salón para celebrar en General Alvear','Descubrí los eventos','#eventos'],
]
export const spaces = [
  ['Exterior','escape','La geometría del domo','Un sendero entre los árboles te lleva hasta el domo. Al caer la tarde, la última luz del día se refleja en los ventanales.'],
  ['Interior','interior','Despertar con el parque a la vista','Abrí las cortinas y dejá que entre la luz de la mañana. Los ventanales triangulares dan al verde del parque.'],
  ['Cocina','cocina','Tu primera mañana','Prepará el mate en la cocina del domo y elegí dónde tomarlo, junto a la ventana o afuera, con los pies en el pasto.'],
  ['Entorno','agua','Más allá de la puerta','Salí a caminar por el parque, buscá la sombra de los árboles o acercate a la piscina. Preguntanos qué incluye tu estadía.'],
]
export const chapters = [
  ['La piscina',['piscina'],'Desde la piscina podés ver los domos entre los árboles. Consultanos por las fechas de la temporada.'],
  ['Jacuzzi y minipiscina',['jacuzzi','madera'],'Después de una caminata, disfrutá del jacuzzi o de la minipiscina japonesa de madera. Consultanos por su uso.'],
  ['Al aire libre',['mesas','parrilla'],'Mesas de madera, pérgolas y un sector de parrilla para alargar la sobremesa a la sombra.'],
]
export const events = [
  ['casamiento','Casamientos','Casamiento','ceremonia','¿Imaginás la ceremonia en el parque y el brindis en el salón? Contanos cómo te gustaría festejar.'],
  ['quince','Fiestas de 15','Fiesta de 15','flor','Elegí una fecha para tus quince y coordiná una visita al salón con tu familia.'],
  ['cumple','Cumpleaños','Cumpleaños','celebrar','Reuní a tus amigos y a tu familia alrededor de la mesa. Contanos cuántos serían.'],
  ['bautismo','Bautismos','Bautismo','salon','Después del bautismo, compartí una tarde con la familia. Consultá por el salón y el parque.'],
  ['capacitacion','Capacitaciones','Capacitación','mesas','Una jornada con tu equipo y una pausa en el parque. Consultá si el espacio se adapta a tu actividad.'],
  ['reunion','Reuniones','Reunión','copas','¿Cuántos se van a reunir? Contanos qué tenés en mente y vemos juntos cómo organizar el espacio.'],
  ['empresa','Festejos empresariales','Festejo empresarial','salon','Brindá con tu equipo por el cierre del año o por un aniversario. Consultanos por la fecha que tenés en mente.'],
]
export const otherEvent = ['otro','Otro evento','Otro evento','celebrar']
