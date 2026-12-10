<script setup lang="ts">
// A diamond that trails the pointer and swells over anything clickable. Mouse and pen only; native cursor stays.
const el = ref<HTMLElement>()
let off = () => {}
onMounted(() => {
  const d = el.value
  if (!d || !matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  let x = -100
  let y = -100
  let cx = x
  let cy = y
  let raf = 0
  const move = (e: PointerEvent) => {
    x = e.clientX
    y = e.clientY
    d.classList.add('on')
    d.classList.toggle('big', !!(e.target as HTMLElement).closest('a,button,[role="tab"]'))
  }
  const leave = () => d.classList.remove('on')
  const frame = () => {
    cx += (x - cx) * 0.2
    cy += (y - cy) * 0.2
    d.style.transform = `translate3d(${cx}px,${cy}px,0)`
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)
  addEventListener('pointermove', move, { passive: true })
  document.documentElement.addEventListener('pointerleave', leave)
  off = () => {
    cancelAnimationFrame(raf)
    removeEventListener('pointermove', move)
    document.documentElement.removeEventListener('pointerleave', leave)
  }
})
onBeforeUnmount(() => off())
</script>

<template>
  <div ref="el" class="gem-cursor" aria-hidden="true">
    <i />
  </div>
</template>

<style scoped>
.gem-cursor{position:fixed;left:0;top:0;z-index:100;pointer-events:none;opacity:0;transition:opacity .3s;mix-blend-mode:difference}
.gem-cursor.on{opacity:1}
.gem-cursor i{display:block;width:12px;height:12px;margin:-6px 0 0 -6px;background:#fff;border-radius:2px;rotate:45deg;transition:scale .35s cubic-bezier(.16,1,.3,1)}
.gem-cursor.big i{scale:3.2}
</style>
