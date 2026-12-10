<script setup lang="ts">
// Counts the first number in `value` up from zero the first time it is on screen. SSR and reduced motion show the final text.
const props = defineProps<{ value: string }>()

const m = props.value.match(/\d[\d,]*(?:\.\d+)?/)
const raw = m?.[0] ?? ''
const target = Number(raw.replace(/,/g, ''))
const decimals = raw.includes('.') ? raw.split('.')[1].length : 0
const before = m ? props.value.slice(0, m.index) : props.value
const after = m ? props.value.slice((m.index ?? 0) + raw.length) : ''

function fmt(x: number) {
  const s = x.toFixed(decimals)
  return raw.includes(',') ? Number(s).toLocaleString('en-US', { minimumFractionDigits: decimals }) : s
}

const shown = ref(raw)
const el = ref<HTMLElement>()
let io: IntersectionObserver | undefined
let raf = 0

function run() {
  const t0 = performance.now()
  const dur = 1100
  const step = (t: number) => {
    const k = Math.min((t - t0) / dur, 1)
    const e = 1 - 2 ** (-10 * k) // expo out, the site's signature curve
    shown.value = fmt(k === 1 ? target : target * e)
    if (k < 1)
      raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
}

onMounted(() => {
  if (!m || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  shown.value = fmt(0)
  io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting)
      return
    io?.disconnect()
    run()
  }, { threshold: 0.4 })
  if (el.value)
    io.observe(el.value)
})

onBeforeUnmount(() => {
  io?.disconnect()
  cancelAnimationFrame(raf)
})
</script>

<template>
  <span ref="el" :aria-label="value"><span aria-hidden="true">{{ before }}{{ shown }}{{ after }}</span></span>
</template>
