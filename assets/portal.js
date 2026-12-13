(() => {
  const root = document.documentElement
  window.addEventListener('load', async () => {
    await document.fonts.ready
    root.dataset.ready = '1'
  }, { once: true })
  const menu = document.querySelector('#menu')
  const toggle = document.querySelector('.nav__toggle')
  const gallery = document.querySelector('#gallery')
  const inquiry = document.querySelector('#inquiry')
  const viewer = gallery.querySelector('[data-viewer]')
  const choices = [...gallery.querySelectorAll('[data-key]')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')

  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'true')
    menu.showModal()
  })
  menu.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'))
  matchMedia('(min-width: 881px)').addEventListener('change', e => {
    if (e.matches && menu.open) menu.close()
  })

  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close())
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return
      const { left, top, right, bottom } = dialog.getBoundingClientRect()
      if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) dialog.close()
    })
  })

  function showPhoto(button) {
    const { key, description, alt } = button.dataset
    const event = key === 'celebrar' || key === 'salon'
    for (const item of choices) item.setAttribute('aria-pressed', String(item === button))
    const photo = new Image()
    photo.alt = alt
    photo.src = `assets/fotos/${key}.webp`
    viewer.replaceChildren(photo)
    gallery.querySelector('h2').textContent = button.getAttribute('aria-label')
    gallery.querySelector('#detail').textContent = description
    inquiry.href = event ? inquiry.dataset.event : inquiry.dataset.stay
    inquiry.querySelector('span').textContent = event ? 'Consultar fecha' : 'Consultar disponibilidad'
  }

  choices.forEach(item => item.addEventListener('click', () => showPhoto(item)))
  document.querySelectorAll('[data-photo]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      if (menu.open) menu.close()
      showPhoto(choices.find(item => item.dataset.key === trigger.dataset.photo))
      gallery.showModal()
      for (const button of choices) {
        if (button.hasChildNodes()) continue
        const image = new Image()
        image.alt = ''
        image.src = `assets/fotos/${button.dataset.key}-mini.webp`
        button.append(image)
      }
    })
  })

  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || menu.open) return
    const offset = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0
    if (!offset) return
    e.preventDefault()
    if (gallery.open) {
      const active = choices.findIndex(item => item.getAttribute('aria-pressed') === 'true')
      const next = choices[(active + offset + choices.length) % choices.length]
      showPhoto(next)
      if (choices.includes(document.activeElement)) next.focus()
    } else if (!e.repeat) {
      document.querySelector(offset > 0 ? '.compare [rel=next]' : '.compare [rel=prev]').click()
    }
  })

  // La profundidad depende del puntero, sin animación continua ni acceso a sensores.
  const fine = matchMedia('(hover: hover) and (pointer: fine)')
  const planes = document.querySelectorAll('[data-depth]')
  let frame = 0
  function move(x, y) {
    if (frame) cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      // Agrandar solo lo necesario para cubrir las franjas que deja el desplazamiento.
      const zoom = 1 + 2.1 * Math.max(Math.abs(x) / innerWidth, Math.abs(y) / innerHeight)
      for (const layer of planes) {
        const depth = Number(layer.dataset.depth)
        if (layer.matches('.hero__bg')) layer.style.setProperty('--zoom', zoom)
        layer.style.translate = `${depth * x}px ${depth * y}px`
      }
      frame = 0
    })
  }
  document.addEventListener('pointermove', e => {
    if (reduced.matches || !fine.matches || menu.open || gallery.open) return
    move((0.5 - e.clientX / innerWidth) * 14, (0.5 - e.clientY / innerHeight) * 10)
  }, { passive: true })
  root.addEventListener('pointerleave', () => move(0, 0))
  reduced.addEventListener('change', () => move(0, 0))
})()

