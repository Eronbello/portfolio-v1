<script setup lang="ts">
import gsap from 'gsap'

// Words light up as the reader scrolls through them, so the pace of the text is the pace of the reader.
const props = defineProps<{ text: string }>()
const words = props.text.split(' ')
const root = ref<HTMLElement>()
let ctx: gsap.Context | undefined
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  ctx = gsap.context(() => {
    gsap.fromTo('.mw', { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: root.value, start: 'top 78%', end: 'bottom 45%', scrub: true } })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="manifesto">
    <p class="wrap text" :aria-label="text">
      <template v-for="(w, i) in words" :key="i">
        <span class="mw" aria-hidden="true">{{ w }}</span>{{ ' ' }}
      </template>
    </p>
  </section>
</template>

<style scoped>
.manifesto{padding-block:clamp(72px,10vw,150px) clamp(24px,4vw,48px)}
.text{font:800 clamp(28px,3.8vw,54px)/1.12 var(--display);font-stretch:108%;letter-spacing:-.02em;margin-block:0;text-wrap:pretty}
</style>
