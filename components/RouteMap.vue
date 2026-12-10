<script setup lang="ts">
import gsap from 'gsap'
import { places } from '~/data'

// Flight-style arcs from Curitiba to where the teams sat, drawn as the reader scrolls. Map: plain equirectangular.
const W = 600
const H = 420
const lon = [-85, 25]
const lat = [-35, 62]
const xy = ([lo, la]: [number, number]) => [(lo - lon[0]) / (lon[1] - lon[0]) * W, (lat[1] - la) / (lat[1] - lat[0]) * H]
const pts = places.map(p => ({ ...p, p: xy(p.at) }))
const home = pts.find(p => p.home)!.p
const arcs = pts.filter(p => !p.home).map((p) => {
  const [x1, y1] = p.p
  const mx = (home[0] + x1) / 2
  const my = (home[1] + y1) / 2
  const bend = Math.hypot(x1 - home[0], y1 - home[1]) * 0.28
  return { city: p.city, d: `M${home[0]},${home[1]} Q${mx + bend * 0.6},${my - bend} ${x1},${y1}` }
})
const left = new Set(['Curitiba', 'London']) // neighbours sit close, so their labels go on opposite sides
const grid = { x: Array.from({ length: 12 }, (_, i) => i * W / 11), y: Array.from({ length: 9 }, (_, i) => i * H / 8) }

const root = ref<SVGSVGElement>()
let ctx: gsap.Context | undefined
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  ctx = gsap.context(() => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.value, start: 'top 80%', end: 'bottom 40%', scrub: 0.6 } })
    tl.fromTo('.arc', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.25, ease: 'none' })
      .fromTo('.city', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, stagger: 0.25, ease: 'back.out(2)', transformOrigin: 'center' }, 0.2)
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <figure class="map">
    <svg ref="root" :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="Teams in New York, London, Hannover and São Paulo, worked with from Curitiba">
      <g class="grid">
        <line v-for="x in grid.x" :key="`x${x}`" :x1="x" :x2="x" y1="0" :y2="H" />
        <line v-for="y in grid.y" :key="`y${y}`" :y1="y" :y2="y" x1="0" :x2="W" />
      </g>
      <path v-for="a in arcs" :key="a.city" class="arc" :d="a.d" pathLength="1" />
      <g v-for="p in pts" :key="p.city" class="city" :class="{ home: p.home }">
        <rect :x="p.p[0] - 6" :y="p.p[1] - 6" width="12" height="12" rx="2" :transform="`rotate(45 ${p.p[0]} ${p.p[1]})`" />
        <text :x="p.p[0] + (left.has(p.city) ? -14 : 14)" :y="p.p[1] + 5" :text-anchor="left.has(p.city) ? 'end' : 'start'">{{ p.city }}</text>
      </g>
    </svg>
    <figcaption>Teams in four countries, from home in Curitiba.</figcaption>
  </figure>
</template>

<style scoped>
.map{margin:0}
svg{display:block;width:100%;height:auto;overflow:visible}
.grid line{stroke:var(--rule);stroke-width:1}
.arc{fill:none;stroke:var(--cobalt);stroke-width:2.5;stroke-dasharray:1;stroke-linecap:round}
.city rect{fill:var(--paper);stroke:var(--cobalt);stroke-width:2.5}
.city.home rect{fill:var(--sun);stroke:var(--ink)}
.city text{font:700 17px var(--text);fill:var(--ink)}
figcaption{margin-top:10px;font-size:15px;color:var(--ink-2)}
</style>
