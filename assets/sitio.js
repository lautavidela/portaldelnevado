(() => {
  const one = (selector, scope=document) => scope.querySelector(selector)
  const all = (selector, scope=document) => [...scope.querySelectorAll(selector)]
  const root = document.documentElement
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const {gallery, dynamic, mobileCover, slides, spaces, events} = JSON.parse(one('#catalog').textContent)
  const compact = matchMedia('(max-width:700px)')
  const hero = one('.hero')
  const menu = one('#menu')
  const modal = one('#photos-dialog')
  const nav = one('.nav')
  const toggle = one('.nav__toggle')
  const year = one('#year')
  year.textContent = new Intl.DateTimeFormat('es-AR',{timeZone:year.dataset.zone,year:'numeric'}).format()
  const path = url => location.protocol === 'file:' ? url : url.replace(/index\.html(?=\?|#|$)/,'')
  all('a[href*="index.html"]').forEach(a => a.setAttribute('href',path(a.getAttribute('href'))))
  window.addEventListener('load',async () => {
    await document.fonts.ready
    root.dataset.ready = '1'
  })

  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded','true')
    menu.showModal()
  })
  menu.addEventListener('close',() => toggle.setAttribute('aria-expanded','false'))
  all('dialog').forEach(el => one('[data-close]',el).onclick = () => el.close())
  all('a',menu).forEach(a => a.addEventListener('click',() => {
    menu.close()
    if(a.hash) {
      const target = one(a.hash)
      target.tabIndex = -1
      target.focus({preventScroll:true})
    }
  }))
  matchMedia('(min-width:881px)').addEventListener('change',e => {
    if(e.matches) menu.close()
  })
  const fixed = () => nav.classList.toggle('fixed',scrollY >= hero.offsetHeight - 1)
  addEventListener('scroll', fixed, {passive:true})
  addEventListener('resize',fixed)
  fixed()

  // Las imágenes en uso se mantienen hasta que la vista siguiente se puede pintar.
  const pending = new WeakMap()
  async function show(frame,key,animate=true){
    const next = new Image()
    const photo = dynamic[key] || gallery[key]
    next.alt = photo.alt
    if(photo.crop && !frame.classList.contains('enlargement')){
      next.dataset.crop = ''
      next.style.cssText = photo.crop
    }
    next.dataset.subject = key
    pending.set(frame,next)
    const mobile = frame.closest('.hero') && key==='escape' && compact.matches
    if(mobile) next.alt = gallery.ocaso.alt
    next.src = frame.classList.contains('enlargement') ? gallery[key].full
      : mobile ? mobileCover : photo.src
    try { await next.decode() }
    catch {
      if(!next.naturalWidth){
        if(frame===one('.enlargement') && pending.get(frame)===next) {
          frame.setAttribute('role','status')
          frame.textContent='No pudimos cargar la imagen. Probá pasar a la siguiente o volver a abrirla.'
        }
        return
      }
    }
    if(pending.get(frame)!==next) return
    const old = one('img',frame)
    if(frame.closest('.hero')) {
      next.className = 'hero__bg'
      next.dataset.depth = '1'
    }
    // Al retirar <source>, el plano saliente debe conservar su encuadre móvil.
    if(old && frame.querySelector('source') && old.currentSrc) old.src = old.currentSrc
    frame.replaceChildren(next)
    if(!old || reduced.matches || !animate || !next.animate) return
    old.setAttribute('aria-hidden','true')
    frame.prepend(old)
    const opening = next.animate([
      {clipPath:'polygon(41% 0,59% 0,52% 50%,59% 100%,41% 100%,48% 50%)', opacity:0, transform:'scale(1.09)'},
      {clipPath:'polygon(-12% 0,112% 0,100% 50%,112% 100%,-12% 100%,0 50%)', opacity:1, transform:'scale(1)'}
    ],{duration:1050,easing:'cubic-bezier(.22,.8,.22,1)'})
    opening.onfinish = opening.oncancel = () => old.remove()
  }

  function swipe(element,go){
    let start
    element.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? e.touches[0] : null
    },{passive:true})
    element.addEventListener('touchend', e => {
      if(!start) return
      const dx=e.changedTouches[0].clientX-start.clientX
      const dy=e.changedTouches[0].clientY-start.clientY
      start = null
      if(Math.abs(dx)>46 && Math.abs(dx)>Math.abs(dy)*1.4) go(dx<0?1:-1)
    },{passive:true})
    element.addEventListener('touchcancel',()=>{ start=null },{passive:true})
  }
  function controls(scope,go){
    one('[rel=next]',scope).onclick = () => go(1)
    one('[rel=prev]',scope).onclick = () => go(-1)
    swipe(scope,go)
  }
  let slide=0
  function changeScene(step){
    slide=(slide+step+slides.length)%slides.length
    const [key,lead,label,anchor]=slides[slide]
    show(one('.landscape'),key)
    const count=one('.count',hero)
    count.firstChild.nodeValue='0'+(slide+1)
    count.setAttribute('aria-label',`Escena ${slide+1} de ${slides.length}`)
    one('.progress',hero).style.setProperty('--step',slide+1)
    const cta=one('.btn',hero)
    cta.firstChild.nodeValue=label+' '
    cta.href=anchor
    one('.hero__lead').textContent=lead
    if(!reduced.matches && cta.animate){
      for(const el of [one('.hero__lead'),cta]) el.animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:550})
    }
  }
  controls(hero,changeScene)
  const syncCover = () => {
    if(slide!==0) return
    const frame = one('.landscape')
    if(one('source',frame)) one('img',frame).alt = gallery[compact.matches?'ocaso':'escape'].alt
    else show(frame,'escape',false)
  }
  syncCover()
  compact.addEventListener('change',syncCover)
  window.addEventListener('load', async () => {
    if(navigator.connection?.saveData) return
    for(const [key] of slides.slice(1)){
      const img=new Image()
      img.fetchPriority='low'
      img.src=dynamic[key].src
      await img.decode().catch(()=>{})
    }
  })

  const book=one('.book')
  const pages=all('.book-pages figure',book)
  const reviewControls=one('.compare',book)
  let page=0
  function changeReview(step){
    pages[page].setAttribute('aria-hidden','true')
    page=(page+step+pages.length)%pages.length
    pages[page].setAttribute('aria-hidden','false')
    one('.count',book).firstChild.nodeValue=String(page+1).padStart(2,'0')
    one('.progress',book).style.setProperty('--step',page+1)
  }
  if(pages.length>1){
    controls(book,changeReview)
    reviewControls.hidden=false
  }

  const fine=matchMedia('(hover:hover) and (pointer:fine)')
  function move(x,y){
    const plane=one('.landscape img:last-child')
    plane.style.setProperty('--zoom',1+2.1*Math.max(Math.abs(x)/innerWidth,Math.abs(y)/innerHeight))
    plane.style.translate=`${x}px ${y}px`
  }
  document.addEventListener('pointermove',e=>{
    if(reduced.matches || !fine.matches || menu.open || modal.open || nav.classList.contains('fixed')) return
    move((.5-e.clientX/innerWidth)*14,(.5-e.clientY/innerHeight)*10)
  },{passive:true})
  root.addEventListener('pointerleave',()=>move(0,0))
  reduced.addEventListener('change',()=>move(0,0))

  function select(selector,render){
    const buttons=all(selector)
    buttons.forEach((btn,i)=>btn.onclick=()=>{
      if(btn.ariaPressed==='true') return
      for(const item of buttons) item.setAttribute('aria-pressed',String(btn===item))
      render(i,btn)
    })
  }
  select('[data-view]',i=>{
    const [,key,title,description]=spaces[i]
    show(one('.room'),key)
    one('.details h3').textContent=title
    one('.details p').textContent=description
  })
  const occasion=one('#occasion')
  const eventPath=one('a',occasion).getAttribute('href').split('?')[0]
  select('[data-event]',i=>{
    const [slug,,,key,description]=events[i]
    show(one('figure',occasion),key)
    one('p',occasion).textContent=description
    one('a',occasion).href=eventPath+'?tipo='+encodeURIComponent(slug)
  })

  const crossing=one('#recorrido')
  const enter=one('#enter')
  const inside=one('#inside')
  let turn=0
  async function switchSide(){
    const id=++turn
    const entering = inside.hidden
    if(entering){
      const photo=one('.threshold img')
      photo.loading='eager'
      if(!photo.complete) await photo.decode().catch(()=>{})
      if(turn!==id) return
    }
    crossing.classList.toggle('inside',entering)
    enter.setAttribute('aria-expanded',String(entering))
    enter.firstChild.nodeValue=entering?'Volver al exterior ':'Entrá al domo '
    inside.hidden=!entering
    if(!entering) enter.focus({preventScroll:true})
  }
  enter.onclick=switchSide

  const more=one('#more')
  const tiles=all('.mosaic button')
  const frame=one('.enlargement')
  let group=tiles
  let position=0
  function filter(key,expanded=false){
    if(key) group=tiles.filter(el=>key==='todas'||gallery[el.dataset.key].groups.includes(key))
    tiles.forEach(el=>{
      const i=group.indexOf(el)
      el.hidden=i<0 || (!expanded && i>=6)
      el.classList.toggle('last-alone', i===group.length-1 && [1,3,5].includes(group.length%6))
      el.dataset.shape=i%6
    })
    one('#quantity').textContent=group.length+' imágenes'
    more.hidden=expanded || group.length<=6
    if(expanded) group[6]?.focus()
  }
  filter('todas')
  select('[data-filter]',(_,btn)=>filter(btn.dataset.filter))
  more.onclick=()=>filter(null,true)
  function changePhoto(step){
    position=(position+step+group.length)%group.length
    const key=group[position].dataset.key
    show(frame,key,false)
    one('p',modal).textContent=gallery[key].alt
    one('small',modal).textContent=`${position+1} / ${group.length} · ${gallery[key].kind}`
  }
  tiles.forEach(btn=>btn.onclick=()=>{
    position=group.indexOf(btn)
    modal.showModal()
    changePhoto(0)
  })
  controls(modal,changePhoto)
  modal.onclose=()=>{
    if(modal.open) return
    pending.delete(frame)
    frame.replaceChildren()
  }
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||menu.open) return
    if(e.key==='Escape' && !modal.open && !inside.hidden){
      const rect=crossing.getBoundingClientRect()
      if(crossing.contains(document.activeElement) || (rect.top<innerHeight/2 && rect.bottom>innerHeight/2)) return switchSide()
    }
    const delta=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
    if(!delta) return
    if(modal.open) changePhoto(delta)
    else if(reviewControls.contains(document.activeElement)) changeReview(delta)
    else if(hero.contains(document.activeElement) || (document.activeElement===document.body && hero.getBoundingClientRect().bottom>innerHeight/2)) changeScene(delta)
    else return
    e.preventDefault()
  })
})()
