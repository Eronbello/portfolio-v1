// v-reveal: watches an element that carries the `rv` class and adds `in` the first time it scrolls into view.
// The class and any delay (--d) live in the template, so server and client render the same markup.
// Hidden only under html.js (set inline in the head), so without JS everything stays visible.
export default defineNuxtPlugin((nuxtApp) => {
  let io: IntersectionObserver | undefined
  const observer = () => io ??= new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting)
        continue
      e.target.classList.add('in')
      io?.unobserve(e.target)
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })

  nuxtApp.vueApp.directive<HTMLElement>('reveal', {
    mounted(el) {
      observer().observe(el)
    },
    unmounted(el) {
      io?.unobserve(el)
    },
    getSSRProps() {
      return {}
    },
  })

  // v-magnetic: the element leans toward the pointer and springs back when it leaves. Mouse only.
  nuxtApp.vueApp.directive<HTMLElement>('magnetic', {
    mounted(el) {
      if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches)
        return
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect()
        el.style.transition = 'translate .2s cubic-bezier(.16,1,.3,1)'
        el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.3}px ${(e.clientY - r.top - r.height / 2) * 0.4}px`
      })
      el.addEventListener('pointerleave', () => {
        el.style.transition = 'translate .7s cubic-bezier(.34,1.56,.64,1)'
        el.style.translate = '0 0'
      })
    },
    getSSRProps() {
      return {}
    },
  })
})
