// Usamos fechas civiles ISO. UTC sólo interviene en la aritmética del calendario.
(() => {
  const civil = date => date.toISOString().slice(0,10)
  const utc = day => new Date(day+'T00:00:00Z')
  const todayIn = (zone,instant=new Date()) => {
    const parts=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(instant)
    const get=key=>parts.find(p=>p.type===key).value
    return [get('year'),get('month'),get('day')].join('-')
  }
  const addDays = (day,n) => civil(new Date(+utc(day)+86400000*n))
  const nights = (start,end) => (utc(end)-utc(start))/86400000
  const first = day => day.slice(0,7)+'-01'
  const monthAt = (day,n) => {
    const d=utc(first(day))
    d.setUTCMonth(d.getUTCMonth()+n)
    return civil(d)
  }
  const display = day => day.split('-').reverse().join('/')
  const quantity = (n,one,many) => n+' '+(n===1?one:many)
  const later = (a,b) => a>b?a:b
  function dateError(today,arrival,departure){
    if(!arrival || arrival<today) return 'Elegí una llegada a partir de hoy.'
    if(!departure || !(nights(arrival,departure)>0)) return 'Elegí una salida posterior a la llegada.'
    return ''
  }
  function draft(place,data){
    const lines=[`¡Hola, ${place}! Vi su página y quisiera consultar ${data.type?'por el salón de eventos':'por una estadía en los domos'}.`]
    if(data.person) lines.push('Mi nombre es '+data.person.replace(/\.$/,'')+'.')
    if(data.type){
      lines.push('Tipo de evento: '+data.type)
      if(data.date) lines.push('Fecha estimada: '+display(data.date))
      lines.push('Cantidad aproximada de invitados: '+data.guests)
    }else{
      lines.push('Llegada: '+display(data.arrival),'Salida: '+display(data.departure),
        'Noches: '+nights(data.arrival,data.departure),'Adultos: '+data.adults)
      if(+data.children>0) lines.push('Menores: '+data.children)
      if(data.domes) lines.push('Domos solicitados: '+data.domes)
    }
    if(data.notes) lines.push('Observaciones: '+data.notes)
    lines.push('',data.type?'Me gustaría conocer la disponibilidad del salón, las tarifas y los servicios incluidos.':'¿Podrían indicarme disponibilidad, tarifas y condiciones para esas fechas?','¡Muchas gracias!')
    return lines.join('\n')
  }
  const toWhatsApp = (number,name,data) => number+'?text='+encodeURIComponent(draft(name,data))
  if(typeof module!=='undefined' && module.exports){
    module.exports={todayIn,nights,dateError,toWhatsApp,addDays,monthAt}
    return
  }

  const form=document.querySelector('#request')
  const {whatsapp,zone,place}=form.dataset
  const currentDay=()=>todayIn(zone)
  const error=document.querySelector('#error')
  const summary=document.querySelector('#summary')
  const calendar=document.querySelector('#calendar')
  const submit=form.querySelector('[type=submit]')
  const field = name => form.elements.namedItem(name)
  const dates={arrival:'',departure:''}
  if(location.protocol!=='file:') document.querySelectorAll('a[href*="index.html"]').forEach(el=>{
    el.setAttribute('href',el.getAttribute('href').replace('index.html',''))
  })

  function mountCalendar(){
    const month=document.querySelector('#month')
    const days=calendar.querySelector('.days')
    const previous=calendar.querySelector('[rel=prev]')
    const next=calendar.querySelector('[rel=next]')
    const reset=calendar.querySelector('#reset')
    const arrival=document.querySelector('#arrival')
    const departure=document.querySelector('#departure')
    let today=currentDay(), cursor=today, editing='arrival'
    const lang = options => new Intl.DateTimeFormat('es-AR',{...options,timeZone:'UTC'})
    const monthLabel=lang({month:'long',year:'numeric'})
    const dayLabel=lang({dateStyle:'full'})
    const earliest = () => editing==='departure' ? later(today,addDays(dates.arrival,1)) : today
    function draw(focus=false){
      for(const button of [arrival,departure]){
        button.setAttribute('aria-pressed',String(button.id===editing))
        const date=dates[button.id]
        button.querySelector('strong').textContent=date?display(date):'Elegí una fecha'
      }
      departure.disabled=reset.disabled=!dates.arrival
      const start=first(cursor)
      const count=utc(addDays(monthAt(start,1),-1)).getUTCDate()
      month.textContent=monthLabel.format(utc(cursor))
      previous.disabled=start<=first(earliest())
      const list=document.createDocumentFragment()
      for(let n=0;n<count;n++){
        const day=addDays(start,n)
        const el=document.createElement('button')
        el.type='button'
        el.dataset.day=day
        el.textContent=n+1
        el.setAttribute('aria-label',dayLabel.format(utc(day)))
        el.disabled=day<earliest()
        el.tabIndex=cursor===day?0:-1
        if(!n) el.style.gridColumnStart=(utc(start).getUTCDay()+6)%7+1
        if(day===today) el.setAttribute('aria-current','date')
        if(day>dates.arrival && day<dates.departure) el.className='between'
        el.setAttribute('aria-pressed',String(day===dates.arrival||day===dates.departure))
        list.append(el)
      }
      days.replaceChildren(list)
      if(focus) days.querySelector('[tabindex="0"]')?.focus()
    }
    function edit(key){
      editing=key
      cursor=later(dates[key],earliest())
      draw(true)
    }
    arrival.onclick=()=>edit('arrival')
    departure.onclick=()=>edit('departure')
    reset.onclick=()=>{
      dates.arrival=dates.departure=''
      edit('arrival')
      update()
    }
    function move(day,focus=true){
      cursor=later(day,earliest())
      draw(focus)
    }
    previous.onclick=()=>move(monthAt(cursor,-1),false)
    next.onclick=()=>move(monthAt(cursor,1),false)
    days.addEventListener('keydown',e=>{
      const day=e.target.dataset.day
      if(!day) return
      const increment={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}
      let candidate
      if(Object.hasOwn(increment,e.key)) candidate=addDays(day,increment[e.key])
      if(e.key==='PageDown') candidate=monthAt(day,1)
      if(e.key==='PageUp') candidate=monthAt(day,-1)
      if(e.key==='Home') candidate=first(day)
      if(e.key==='End') candidate=addDays(monthAt(day,1),-1)
      if(candidate){
        e.preventDefault()
        move(candidate)
      }
    })
    days.addEventListener('click',e=>{
      const day=e.target.dataset.day
      if(!day || day<earliest()) return
      if(editing==='arrival'){
        dates.arrival=day
        if(dates.departure<=day) dates.departure=''
        edit('departure')
      }else{
        dates.departure=day
        cursor=day
        draw(true)
      }
      update()
    })
    draw()
    return {
      focusMissing(){edit(!dates.arrival||dates.arrival<currentDay()?'arrival':'departure')},
      refresh(){
        if(today===currentDay()) return
        today=currentDay()
        if(dates.arrival && dates.arrival<today){
          dates.arrival=dates.departure=''
          editing='arrival'
        }
        move(cursor,false)
      }
    }
  }

  function read(){
    const values=Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,value.trim()]))
    if(calendar) return {...values,...dates}
    if(values.type) values.type=field('type').selectedOptions[0].textContent
    return values
  }
  function update(){
    error.textContent=''
    for(const input of form.querySelectorAll('input[type=number]')){
      const invalid=input.value!=='' && (!/^\d+$/.test(input.value) || !Number.isSafeInteger(input.valueAsNumber))
      input.setCustomValidity(invalid?'Ingresá una cantidad entera, solo con números.':'')
    }
    const d=read()
    if(!calendar){
      summary.textContent=[d.type,d.date&&display(d.date),field('guests').validity.valid&&quantity(+d.guests,'invitado','invitados')].filter(Boolean).join(' · ')
      return
    }
    const people=+d.adults + +d.children
    const details=[]
    if(d.arrival) details.push(display(d.arrival)+(d.departure?' → '+display(d.departure):' · Elegí la salida'))
    else details.push('Elegí la llegada y la salida')
    if(d.departure) details.push(quantity(nights(d.arrival,d.departure),'noche','noches'))
    if(field('adults').validity.valid && field('children').validity.valid) details.push(quantity(people,'huésped','huéspedes'))
    if(d.domes && field('domes').validity.valid) details.push(quantity(+d.domes,'domo','domos'))
    summary.textContent=details.join(' · ')
  }
  const picker=calendar && mountCalendar()
  if(!calendar){
    const type=field('type')
    const image=document.querySelector('.cover img')
    const fallback={src:image.getAttribute('src'),alt:image.alt}
    function showPhoto(){
      const {src,alt}=type.value?type.selectedOptions[0].dataset:fallback
      if(image.getAttribute('src')!==src){
        image.src=src
        image.alt=alt
      }
    }
    const preset=new URLSearchParams(location.search).get('tipo')
    if([...type.options].some(option=>option.value===preset)) type.value=preset
    type.addEventListener('change',showPhoto)
    showPhoto()
  }
  form.addEventListener('input',update)
  form.addEventListener('change',update)
  function refresh(){
    if(picker) picker.refresh()
    else field('date').min=currentDay()
    update()
  }
  window.addEventListener('pageshow',refresh)
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden) refresh() })
  refresh()
  form.addEventListener('submit',e=>{
    e.preventDefault()
    refresh()
    const d=read()
    if(picker){
      error.textContent=dateError(currentDay(),d.arrival,d.departure)
      if(error.textContent){
        picker.focusMissing()
        calendar.scrollIntoView({block:'center'})
        return
      }
    }
    if(!form.reportValidity()) return
    window.open(toWhatsApp(whatsapp,place,d),'_blank','noopener,noreferrer')
  })
  submit.disabled=false
  document.fonts.ready.then(()=>document.documentElement.dataset.ready='1')
})()
