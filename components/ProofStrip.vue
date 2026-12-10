<script setup lang="ts">
import { proof } from '~/data'

// Moves only while the page scrolls: speed and slant follow scroll velocity, so nothing plays on its own.
const track = ref<HTMLElement>()
let raf = 0
let io: IntersectionObserver | undefined

onMounted(() => {
  const { $lenis } = useNuxtApp()
  const el = track.value
  if (!el || !$lenis)
    return
  let x = 0
  let skew = 0
  const frame = () => {
    const v = $lenis.velocity
    x -= v * 0.7 + 0.25 * Math.sign(v)
    const w = el.scrollWidth / 2
    x = ((x % w) - w) % w
    skew += (Math.max(-10, Math.min(10, -v * 0.35)) - skew) * 0.12
    el.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`
    raf = requestAnimationFrame(frame)
  }
  io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf)
    if (e.isIntersecting)
      raf = requestAnimationFrame(frame)
  })
  io.observe(el)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  io?.disconnect()
})
</script>

<template>
  <section class="strip" aria-label="Measured results">
    <ul class="sr-only">
      <li v-for="p in proof" :key="p">
        {{ p }}
      </li>
    </ul>
    <div ref="track" class="track" aria-hidden="true">
      <template v-for="k in 2" :key="k">
        <span v-for="p in proof" :key="`${k}-${p}`" class="item">{{ p }}<i class="gem" /></span>
      </template>
    </div>
  </section>
</template>

<style scoped>
.strip{overflow:hidden;padding-block:clamp(28px,4vw,52px);border-bottom:2px solid var(--ink)}
.track{display:flex;width:max-content;will-change:transform}
.item{display:flex;align-items:center;gap:clamp(24px,3vw,44px);padding-right:clamp(24px,3vw,44px);font:800 clamp(40px,6.4vw,96px)/1 var(--display);font-stretch:125%;letter-spacing:-.03em;color:var(--ink);white-space:nowrap}
.gem{width:.32em;height:.32em;background:var(--cobalt);rotate:45deg;border-radius:.05em;flex:none}
@media (prefers-reduced-motion:reduce){
  .track{flex-wrap:wrap;width:auto}
  .track>.item:nth-child(n+6){display:none}
  .item{font-size:clamp(28px,4vw,48px)}
}
</style>
