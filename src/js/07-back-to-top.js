;(function () {
  'use strict'

  const button = document.querySelector('.back-to-top')
  if (!button) return

  function update () {
    button.classList.toggle('is-visible', window.scrollY > window.innerHeight)
  }

  // scroll-behavior (smooth, or auto under prefers-reduced-motion) is handled by CSS on html
  button.addEventListener('click', function () {
    window.scrollTo(0, 0)
  })
  window.addEventListener('scroll', update, { passive: true })
  update()
})()
