export const place = {
  name: 'Portal del Nevado', category: 'Complejo turístico y salón de eventos',
  lead: 'Domos geodésicos y salón de eventos',
  street: 'Alem Norte 1420', city: 'General Alvear, Mendoza', country: 'Argentina',
  phone: '2625-668100', mobile: '5492625668100',
  get whatsapp() { return 'https://wa.me/' + this.mobile },
  instagram: 'https://www.instagram.com/portaldelnevado/',
  maps: 'https://maps.app.goo.gl/VaCGqZ18xbXiaKGYA',
  logo: 'assets/aguila.svg', zone: 'America/Argentina/Mendoza',
  notice: 'Propuesta web no oficial · Imágenes ilustrativas recreadas con IA',
  stayNote: 'Consultá disponibilidad y tarifas para las fechas seleccionadas. El complejo confirma las condiciones de reserva.',
  eventNote: 'La disponibilidad, capacidad, servicios y presupuesto se confirman directamente con Portal del Nevado.',
}
export const routes = {
  stay: 'reservar/index.html', event: 'eventos/index.html', home: 'index.html',
}
export const navigation = {domos:'Domos', experiencia:'Experiencia', eventos:'Eventos', galeria:'Galería'}
export const services = {
  unit: ['Cama matrimonial', 'Cocina'],
  shared: ['Wifi gratuito', 'Cochera', 'Piscina', 'Jacuzzi'],
  seen: ['Minipiscina japonesa de madera','Reposeras','Pérgolas','Mesas exteriores','Parrilla','Sectores semicubiertos'],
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
  cocina: ['Mesada con bacha y heladera bajo mesada en el interior', 'interior domos'],
  madera: ['Minipiscina japonesa de madera en el parque', 'agua exterior'],
  agua: ['El domo entre los árboles junto al agua', 'domos parque agua'],
  parrilla: ['Parrilla circular en el jardín', 'exterior'],
  salon: ['Salón con mesas dispuestas para una celebración', 'eventos'],
  celebrar: ['Flores en tonos durazno y copas sobre la mesa', 'eventos'],
  flor: ['Detalle de una flor rosa y mantelería del salón', 'eventos'],
  copas: ['Copas y platos dispuestos para un encuentro', 'eventos'],
}
export const gallery = Object.fromEntries(Object.entries(photos).map(([key,[alt, groups]]) => [key, {
  alt, groups:groups.split(' '), kind:'Recreación con IA',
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
  ['Exterior','escape','La geometría del domo','Los senderos cruzan el césped hasta los domos. A la última luz del día, los grandes ventanales se encienden entre los árboles.'],
  ['Interior','interior','Despertar con el parque a la vista','La luz entra por los ventanales triangulares y recorre la madera. Desde la cama podés ver cómo se mueve la sombra de los árboles.'],
  ['Cocina','cocina','Tu primera mañana','Prepará el mate en la cocina del domo y elegí dónde tomarlo. Cerca de la ventana o afuera, con los pies en el pasto.'],
  ['Entorno','agua','Más allá de la puerta','Salí al parque, buscá un lugar bajo los árboles o acercate a la piscina. Para usar las instalaciones, consultá las condiciones de tu estadía.'],
]
export const chapters = [
  ['La piscina',['piscina'],'Desde el agua, los domos se asoman entre los árboles. Consultá la temporada de piscina antes de venir.'],
  ['Jacuzzi y madera',['jacuzzi','madera'],'En el parque hay un jacuzzi y una minipiscina japonesa de madera. Preguntanos por las condiciones de uso.'],
  ['Al aire libre',['mesas','parrilla'],'Mesas de madera, pérgolas y un sector de parrilla para alargar la sobremesa a la sombra.'],
]
export const events = [
  ['casamiento','Casamientos','Casamiento','ceremonia','¿Imaginás la ceremonia en el parque y el brindis en el salón? Contanos cómo te gustaría festejar.'],
  ['quince','Fiestas de 15','Fiesta de 15','flor','Elegí una fecha para tus quince y coordiná una visita al salón con tu familia.'],
  ['cumple','Cumpleaños','Cumpleaños','celebrar','Reuní a tus amigos y a tu familia alrededor de la mesa. Contanos cuántos serían.'],
  ['bautismo','Bautismos','Bautismo','salon','Después del bautismo, compartí una tarde con la familia. Consultá por el salón y el parque.'],
  ['capacitacion','Capacitaciones','Capacitación','mesas','Una jornada con tu equipo y una pausa en el parque. Consultá si el espacio se adapta a tu actividad.'],
  ['reunion','Reuniones','Reunión','copas','Contanos el motivo del encuentro y cuántas personas esperás para conversar sobre el espacio.'],
  ['empresa','Festejos empresariales','Festejo empresarial','salon','Un brindis de fin de año o un aniversario con tu equipo. Pedí una propuesta para tu fecha.'],
]
export const otherEvent = ['otro','Otro evento','Otro evento, sujeto a consulta','celebrar']
export const pending = [
  'Cantidad, tipos y capacidad de los domos. Tarifas, estadía mínima y disponibilidad.',
  'Horarios, cancelaciones, condiciones, medios de pago y servicios incluidos. Desayuno, limpieza y mascotas.',
  'Temporada de piscina, condiciones de uso de jacuzzi, minipiscina, parrilla y demás instalaciones.',
  'Capacidad, precios y horarios del salón. Catering, decoración, sonido y organización.',
  'Validar con el titular la marca, las imágenes y las autorizaciones de uso antes de publicar.',
]