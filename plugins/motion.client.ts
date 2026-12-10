import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis share one clock. Off under reduced motion.
export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(ScrollTrigger)
  nuxtApp.hook('page:finish', () => {
    requestAnimationFrame(() => ScrollTrigger.refresh())
  })
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  if (matchMedia('(prefers-reduced-motion: reduce)').matches)
    return { provide: { lenis: null as Lenis | null } }
  const lenis = new Lenis({ lerp: 0.11 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(t => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  nuxtApp.hook('page:finish', () => {
    if (!location.hash)
      lenis.scrollTo(0, { immediate: true })
  })
  // in-page links glide instead of jumping
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a[href^="/#"], a[href^="#"]')
    const id = a?.getAttribute('href')?.split('#')[1]
    const target = id && document.getElementById(id)
    if (!target || id === 'main' || location.pathname !== '/')
      return
    e.preventDefault()
    lenis.scrollTo(target, { duration: 1.4 })
    history.replaceState(null, '', `#${id}`)
  })
  return { provide: { lenis: lenis as Lenis | null } }
})
