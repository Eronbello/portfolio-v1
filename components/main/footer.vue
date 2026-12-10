<script setup lang="ts">
import gsap from 'gsap'
import { profile } from '~/data'

// The headline widens with Archivo's width axis as the section scrolls in: narrow and tense, then open.
const root = ref<HTMLElement>()
let ctx: gsap.Context | undefined
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  ctx = gsap.context(() => {
    gsap.fromTo('.big', { fontStretch: '62%', letterSpacing: '-0.01em' }, { fontStretch: '125%', letterSpacing: '-0.045em', ease: 'none', scrollTrigger: { trigger: root.value, start: 'top 95%', end: 'top 25%', scrub: 0.5 } })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())

const copied = ref(false)
async function copy() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  }
  catch {
    window.location.href = `mailto:${profile.email}`
  }
}
</script>

<template>
  <section id="contact" ref="root" class="cobalt band">
    <h2 class="wrap h-display big">
      Building with AI? Let's talk.
    </h2>
    <div class="wrap grid">
      <div>
        <p class="lede">
          Open to AI engineer, founding engineer and senior full-stack roles, remote or in London.
        </p>
      </div>
      <div class="ways">
        <a v-magnetic :href="`mailto:${profile.email}`" class="mail">{{ profile.email }}</a>
        <button v-magnetic type="button" class="copy" @click="copy">
          {{ copied ? 'Email copied' : 'Copy email' }}
        </button>
        <div class="links">
          <a :href="profile.linkedin" rel="noopener" target="_blank">LinkedIn</a>
          <a :href="profile.github" rel="noopener" target="_blank">GitHub</a>
          <NuxtLink to="/blogs">
            Writing
          </NuxtLink>
        </div>
      </div>
    </div>
    <p class="wrap fine">
      Designed and built by Eron Bello with Nuxt. Every figure on this site comes from a measurement in the project it names.
    </p>
  </section>
</template>

<style scoped>
.grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:36px 64px;align-items:end}
.big{font-size:clamp(52px,10.5vw,168px);line-height:.92;font-stretch:125%;letter-spacing:-.045em;margin-bottom:clamp(32px,5vw,64px);max-width:none}
.ways{display:grid;gap:14px;justify-items:start}
.mail{font:800 clamp(22px,2.4vw,30px)/1.2 var(--display);font-stretch:110%;overflow-wrap:anywhere;text-decoration:none;background:linear-gradient(var(--sun),var(--sun)) left bottom/0 3px no-repeat;padding-bottom:4px;transition:background-size .5s var(--e)}
.mail:hover{background-size:100% 3px}
.copy{font:600 15px/1 var(--text);min-height:44px;padding:0 18px;border-radius:999px;border:1.5px solid var(--on-cobalt);background:transparent;color:var(--on-cobalt);cursor:pointer}
.copy:hover{background:var(--on-cobalt);color:var(--cobalt)}
.links{display:flex;gap:8px 22px;flex-wrap:wrap;font-weight:600}
.links a{padding:8px 0}
.fine{margin-top:56px;font-size:14px;opacity:.8}
@media (max-width:820px){.grid{grid-template-columns:minmax(0,1fr)}}
</style>
