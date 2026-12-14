import {place,routes,events,otherEvent,gallery} from './content.mjs'
import {head,brand,icon,photo} from './layout.mjs'

const count = (id,label,min,value) => `<label>${label}
  <input name="${id}" type="number" min="${min}" step="1" inputmode="numeric" ${value!==''?'required':''} value="${value}" placeholder="Opcional"></label>`
const heading = `<div class="dates">
  <button type="button" aria-pressed="true" id="arrival">Llegada <strong>Elegí una fecha</strong></button>
  <button type="button" aria-pressed="false" id="departure" disabled>Salida <strong>Elegí una fecha</strong></button>
  <button type="button" id="reset" disabled>Limpiar</button>
</div>`
const stay = `<fieldset id="calendar">
  <legend>Fechas de tu estadía</legend>
  ${heading}
  <div class="month">
    <button type="button" rel="prev" aria-label="Mes anterior">${icon('arrow')}</button>
    <h2 id="month" aria-live="polite"></h2>
    <button type="button" rel="next" aria-label="Mes siguiente">${icon('arrow')}</button>
  </div>
  <div class="week" aria-hidden="true"><span>Lu</span><span>Ma</span><span>Mi</span><span>Ju</span><span>Vi</span><span>Sá</span><span>Do</span></div>
  <div class="days" role="group" aria-labelledby="month" aria-describedby="keys"></div>
  <p class="visually-hidden" id="keys">Usá las flechas para cambiar de día, Av Pág y Re Pág para cambiar de mes y Enter para elegir la fecha.</p>
</fieldset>
<div class="counts">
  ${count('adults','Adultos',1,2)}
  ${count('children','Menores',0,0)}
  ${count('domes','Domos',1,'')}
</div>`

const party = `<label>Tipo de evento
  <select name="type" required>
    <option value="">Elegí el tipo de evento</option>
    ${[...events,otherEvent].map(([slug,,label,key])=>`<option value="${slug}" data-src="../${gallery[key].src}" data-alt="${gallery[key].alt}">${label}</option>`).join('')}
  </select>
</label>
<div class="event-info">
  <label>Fecha estimada <small>(opcional)</small><input type="date" name="date"></label>
  ${count('guests','Invitados aprox.',1,'').replace('placeholder="Opcional"','required placeholder="Cantidad"')}
</div>`

export function formPage(isStay){
  const page=isStay?'estadia':'salon'
  const name=isStay?'Consulta de estadía':'Consulta de evento'
  const cover=isStay?'escape':'celebrar'
  const back=isStay?'domos':'eventos'
  const note=isStay?place.stayNote:place.eventNote
  return `${head(name,note,page)}
<body>
  <main class="inquiry">
    <div class="cover">
      ${photo(cover,'','../',true)}
      <div class="cover-nav">${brand('../index.html')}<a class="return" href="../index.html#${back}">${icon('arrow')} Volver al sitio</a></div>
      <div class="cover-title">
        <h1>${isStay?'Una pausa <em>en Mendoza</em>':'Celebrá <em>a tu manera</em>'}</h1>
        <p>${isStay?place.city:'Salón de eventos · '+place.city}</p>
      </div>
    </div>
    <div class="sheet">
      <form id="request" data-whatsapp="${place.whatsapp}" data-zone="${place.zone}" data-place="${place.name}">
        <h2>${isStay?'Consultá tu <em>estadía</em>':'Contanos sobre <em>tu evento</em>'}</h2>
        <p class="note">${note}</p>
        ${isStay?stay:party}
        <div class="extras">
          <label>Nombre <small>(opcional)</small><input name="person" autocomplete="given-name" placeholder="Tu nombre"></label>
          <label>Observaciones <small>(opcional)</small><textarea name="notes" rows="1" placeholder="${isStay?'¿Alguna consulta?':'¿Qué tenés en mente?'}"></textarea></label>
        </div>
        <div id="summary" role="status" aria-atomic="true"></div>
        <p id="error" role="alert"></p>
        <button class="btn btn--primary" type="submit" disabled>Continuar por WhatsApp ${icon('external')}</button>
        <p class="help">Se abre un borrador que podés editar. ${isStay?'La consulta no confirma una reserva.':'El salón se reserva directamente con el complejo.'}</p>
        <noscript>Para preparar el mensaje, activá JavaScript o <a href="${place.whatsapp}">escribinos por WhatsApp</a>.</noscript>
        <div class="switch"><a href="../${isStay?routes.event:routes.stay}">${isStay?'Quiero consultar por un evento':'Quiero consultar una estadía'} ${icon('arrow')}</a></div>
        <p class="disclosure">${place.notice}</p>
      </form>
    </div>
  </main>
</body>
</html>
`
}
