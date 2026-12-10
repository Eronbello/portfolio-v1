<script setup lang="ts">
import gsap from 'gsap'
import { award } from '~/data'

// The orbit turns with the scroll, not on its own.
const root = ref<HTMLElement>()
let ctx: gsap.Context | undefined
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  ctx = gsap.context(() => {
    gsap.fromTo('.orbit', { rotate: -40 }, { rotate: 220, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top bottom', end: 'bottom top', scrub: 0.8 } })
    gsap.from('.place', { yPercent: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root.value, start: 'top 70%' } })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="award" ref="root" class="award">
    <div class="wrap grid">
      <div class="mark" aria-hidden="true">
        <svg viewBox="0 0 200 200" class="sky">
          <circle v-for="i in 28" :key="i" :cx="(i * 73) % 200" :cy="(i * 41) % 200" :r="i % 5 ? 0.9 : 1.6" fill="#fff" :opacity="i % 3 ? 0.35 : 0.7" />
        </svg>
        <div class="planet" />
        <div class="orbit">
          <i />
        </div>
        <span class="place">{{ award.place }}</span>
      </div>
      <div class="copy">
        <h2 class="h-display title">
          {{ award.title }}
        </h2>
        <p class="lede text">
          {{ award.text }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.award{background:var(--ink);color:#fff;padding-block:clamp(64px,9vw,128px);overflow:hidden}
.grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px 64px;align-items:center}
.mark{position:relative;aspect-ratio:1;max-width:520px;width:100%;display:grid;place-items:center}
.sky{position:absolute;inset:-10%;width:120%;height:120%}
.planet{position:absolute;width:44%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#3F5BEF,var(--cobalt) 45%,var(--cobalt-deep))}
.orbit{position:absolute;width:86%;aspect-ratio:1;border-radius:50%;border:2px dashed rgba(255,255,255,.28)}
.orbit i{position:absolute;top:50%;left:-9px;width:16px;height:16px;margin-top:-8px;background:var(--sun);rotate:45deg;border-radius:3px;box-shadow:0 0 24px var(--sun)}
.place{position:relative;font:800 clamp(120px,19vw,260px)/.8 var(--display);font-stretch:125%;letter-spacing:-.05em;color:var(--sun);text-shadow:0 8px 40px rgba(10,20,64,.6)}
.title{font-size:clamp(34px,4.4vw,60px);color:#fff}
.text{margin-top:20px;color:rgba(255,255,255,.82)}
@media (max-width:820px){
  .grid{grid-template-columns:minmax(0,1fr)}
  .mark{max-width:360px;margin-inline:auto}
}
</style>
