<script lang="ts" setup>
import gsap from 'gsap'
import { award, experience, extras, lab, pipelines, profile, work } from '~/data'
import type { Shape } from '~/utils/shapes'

useHead({
  title: 'AI products, end to end',
  meta: [{ name: 'description', content: profile.headline }],
})

defineOgImageComponent('About', {
  headline: 'AI products, end to end',
  title: profile.name,
  description: profile.headline,
  link: '/eron.jpeg',
})

const { data: posts } = await useAsyncData('home-posts', () =>
  queryContent('/blogs').where({ published: true }).only(['_path', 'title', 'date', 'description']).find())

const words = profile.headline.split(' ')
const shape = ref<Shape>(pipelines[0].kind)

const gallery = ref<HTMLElement>()
const track = ref<HTMLElement>()
const bar = ref<HTMLElement>()
const timeline = ref<HTMLElement>()
let mm: gsap.MatchMedia | undefined
onMounted(() => {
  mm = gsap.matchMedia()
  // work scrolls sideways while the section is pinned; the same query switches the CSS layout
  mm.add('(min-width: 981px) and (prefers-reduced-motion: no-preference)', () => {
    const t = track.value!
    const dist = () => t.scrollWidth - document.documentElement.clientWidth
    gsap.to(t, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: gallery.value,
        start: 'top top',
        end: () => `+=${dist()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        onUpdate: s => bar.value?.style.setProperty('transform', `scaleX(${s.progress})`),
      },
    })
  })
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo('.spine i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: timeline.value, start: 'top 75%', end: 'bottom 60%', scrub: true } })
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <div>
    <section class="cobalt hero">
      <div class="wrap">
        <div class="top">
          <div>
            <a v-magnetic href="#award" class="badge"><i class="gem" aria-hidden="true" />{{ award.badge }}</a>
            <h1 class="h-display title" :aria-label="profile.headline">
              <template v-for="(w, i) in words" :key="i">
                <span class="w" aria-hidden="true"><span :style="{ '--k': i }">{{ w }}</span></span>{{ ' ' }}
              </template>
            </h1>
            <p class="lede intro">
              {{ profile.intro }}
            </p>
          </div>
          <ParticleField :shape="shape" class="field" />
        </div>
        <Machine :pipelines="pipelines" class="machine" @pipe="shape = $event" />
        <p class="now">
          {{ profile.now }}
        </p>
      </div>
    </section>

    <ProofStrip />
    <ManifestoText :text="profile.manifesto" />

    <section id="work" ref="gallery" class="gallery">
      <div ref="track" class="g-track">
        <header class="g-intro">
          <h2 v-reveal class="h-section rv">
            Selected work
          </h2>
          <p v-reveal class="lede sub rv" style="--d: 80ms">
            Products I designed, built and run myself, from the database to the GPU.
          </p>
        </header>
        <article v-for="w in work" :key="w.slug" v-reveal class="card rv">
          <div class="c-text">
            <h3 class="h-display row-name" :style="{ viewTransitionName: `name-${w.slug}` }">
              {{ w.name }}
            </h3>
            <p class="status">
              {{ w.status }}
            </p>
            <p class="row-line">
              {{ w.line }}
            </p>
            <ul class="built">
              <li v-for="b in w.built" :key="b">
                {{ b }}
              </li>
            </ul>
            <p class="stack">
              {{ w.stack }}
            </p>
            <p class="more">
              <NuxtLink :to="`/work/${w.slug}`">
                Read the case study<span class="sr-only"> on {{ w.name }}</span>
              </NuxtLink>
              <a v-if="w.url" :href="w.url" rel="noopener" target="_blank">Visit {{ w.url.replace('https://', '') }}</a>
            </p>
          </div>
          <div class="c-side">
            <MachinePreview :kind="w.kind" :s="9" :n="4" class="c-vis" :style="{ viewTransitionName: `vis-${w.slug}` }" />
            <CountUp class="fig" :value="w.figure" />
            <span class="fig-label">{{ w.figureLabel }}</span>
          </div>
        </article>
      </div>
      <div class="g-bar" aria-hidden="true">
        <i ref="bar" />
      </div>
    </section>

    <section class="band mist">
      <div class="wrap">
        <h2 v-reveal class="h-section rv">
          From the lab
        </h2>
        <p v-reveal class="lede sub rv" style="--d: 80ms">
          Experiments I ran to decide what to build, and what it should cost.
        </p>
        <div class="lab">
          <div v-for="(l, i) in lab" :key="l.name" v-reveal class="lab-item rv" :class="{ big: l.chart }" :style="{ '--d': `${(i % 2) * 120}ms` }">
            <h3>{{ l.name }}</h3>
            <p>{{ l.text }}</p>
            <figure v-if="l.chart" class="chart">
              <figcaption>{{ l.chart.title }}</figcaption>
              <div v-for="(b, k) in l.chart.bars" :key="b.label" class="bar" :class="{ mine: b.mine }" :style="{ '--w': b.value / Math.max(...l.chart.bars.map(x => x.value)), '--k': k }">
                <span class="b-label">{{ b.label }}</span>
                <span class="b-track"><i /></span>
                <CountUp class="b-val" :value="b.text" />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <AwardBand />

    <section id="experience" class="band">
      <div class="wrap">
        <div class="exp-head">
          <div>
            <h2 v-reveal class="h-section rv">
              Experience
            </h2>
            <p v-reveal class="lede sub rv" style="--d: 80ms">
              Eight years shipping for product teams in four countries.
            </p>
          </div>
          <RouteMap class="routes" />
        </div>
        <div ref="timeline" class="timeline">
          <span class="spine" aria-hidden="true"><i /></span>
          <ol class="jobs">
            <li v-for="j in experience" :key="j.company" v-reveal class="job rv">
              <span class="year">{{ j.years }}</span>
              <div>
                <h3 class="job-head">
                  {{ j.company }}
                </h3>
                <p class="job-role">
                  {{ j.role }}, {{ j.place }}
                </p>
                <p class="job-text">
                  {{ j.text }}
                </p>
              </div>
            </li>
          </ol>
        </div>
        <ul v-reveal class="extras rv">
          <li v-for="x in extras" :key="x">
            {{ x }}
          </li>
        </ul>
      </div>
    </section>

    <section v-if="posts?.length" class="band mist">
      <div class="wrap">
        <h2 v-reveal class="h-section rv">
          Writing
        </h2>
        <ul class="posts">
          <li v-for="p in posts" :key="p._path" v-reveal class="rv">
            <NuxtLink :to="p._path" class="post">
              <span class="post-title">{{ p.title }}</span>
              <span class="post-desc">{{ p.description }}</span>
              <span class="post-date">{{ p.date }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero{padding-block:clamp(20px,4vw,56px) clamp(48px,6vw,88px)}
.top{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:24px;align-items:center}
.field{height:clamp(300px,34vw,460px);animation:up 1.2s var(--e) .2s both}
.badge{display:inline-flex;align-items:center;gap:10px;margin-bottom:22px;padding:9px 16px;border-radius:999px;background:var(--sun);color:var(--ink);font-weight:700;font-size:15px;text-decoration:none;animation:up .8s var(--e) both}
.badge .gem{width:9px;height:9px;background:var(--ink);rotate:45deg;border-radius:2px}
.title{font-size:clamp(38px,4.6vw,66px);margin-top:0}
.w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.1em;margin-bottom:-.1em}
.w>span{display:inline-block;animation:word-in 1s var(--e) both;animation-delay:calc(var(--k) * 32ms)}
@keyframes word-in{from{transform:translateY(105%)}}
.intro{margin-top:24px;color:color-mix(in srgb,var(--on-cobalt) 90%,transparent);animation:up .9s var(--e) .4s both}
.machine{margin-top:clamp(32px,4vw,52px);animation:up 1s var(--e) .55s both}
.now{margin:22px 0 0;font-size:15px;font-weight:600;opacity:.9;animation:up .9s var(--e) .7s both}
@keyframes up{from{opacity:0;transform:translateY(24px)}}
@media (prefers-reduced-motion:reduce){.w>span,.intro,.machine,.now,.badge,.field{animation:none}}

.sub{color:var(--ink-2);margin-bottom:clamp(28px,4vw,48px)}

.gallery{position:relative;padding-block:clamp(56px,7vw,104px)}
.g-track{display:grid;gap:28px;max-width:1200px;margin-inline:auto;padding-inline:clamp(20px,4vw,40px)}
.card{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:28px 40px;border:2px solid var(--ink);border-radius:28px;padding:clamp(22px,3vw,40px);background:var(--paper)}
.row-name{font-size:clamp(30px,3.2vw,44px);transition:transform .18s var(--e)}
@media (hover:hover){.card:hover .row-name{transform:translateX(6px)}}
.status{margin:10px 0 18px;font-size:15px;color:var(--ink-2)}
.row-line{margin:0 0 12px;font-size:19px;line-height:1.45;font-weight:600}
.built{margin:0;padding-left:20px;color:var(--ink-2)}
.built li{margin-bottom:6px}
.stack{margin:14px 0 0;font-size:15px;color:var(--ink-2)}
.more{display:flex;flex-wrap:wrap;gap:8px 22px;margin:14px 0 0;font-weight:600}
.more a{padding:6px 0}
.c-side{display:grid;align-content:start;gap:10px}
.c-vis{background:var(--cobalt);border-radius:20px;padding:16px;min-height:0;height:300px;margin-bottom:10px}
.fig{font:800 clamp(34px,3.6vw,52px)/1 var(--display);font-stretch:118%;letter-spacing:-.02em;color:var(--cobalt);white-space:nowrap}
.fig-label{font-size:15px;line-height:1.4;color:var(--ink-2);max-width:30ch}
.g-bar{display:none}
@media (min-width:981px) and (prefers-reduced-motion:no-preference){
  .gallery{height:100svh;padding-block:0;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
  .g-track{display:flex;align-items:center;gap:36px;width:max-content;max-width:none;margin:0;padding-inline:max(40px,calc((100vw - 1200px) / 2)) 8vw}
  .g-intro{width:min(380px,30vw);flex:none}
  .card{width:min(1000px,76vw);flex:none;max-height:calc(100svh - 110px)}
  .g-bar{display:block;position:absolute;left:max(40px,calc((100vw - 1200px) / 2));right:max(40px,calc((100vw - 1200px) / 2));bottom:36px;height:3px;background:var(--rule)}
  .g-bar i{display:block;height:100%;background:var(--cobalt);transform-origin:left;transform:scaleX(0)}
}

.lab{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 32px}
.lab-item{border-top:2px solid var(--ink);padding-top:20px}
.lab-item.big{background:var(--paper);border:0;border-radius:24px;padding:clamp(22px,3vw,36px)}
.lab-item h3{font:800 21px/1.2 var(--display);font-stretch:108%;margin:0 0 8px}
.lab-item.big h3{font-size:clamp(22px,2.2vw,28px)}
.lab-item p{margin:0;color:var(--ink-2);max-width:60ch}
.chart{margin:26px 0 0;display:grid;gap:14px}
.chart figcaption{font-size:14px;font-weight:600;color:var(--ink-2)}
.bar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:end}
.b-label{font-size:15px;font-weight:600}
.b-val{grid-column:2;grid-row:1 / span 2;align-self:end;font:800 clamp(24px,2.6vw,34px)/1 var(--display);font-stretch:115%;color:var(--ink-2);font-variant-numeric:tabular-nums}
.bar.mine .b-val{color:var(--cobalt)}
.b-track{height:14px;border-radius:7px;background:var(--mist);overflow:hidden}
.b-track i{display:block;height:100%;width:calc(var(--w) * 100%);min-width:10px;border-radius:7px;background:var(--ink-2);transform-origin:left;transition:transform 1.2s var(--e) calc(.25s + var(--k) * .15s)}
.bar.mine .b-track i{background:var(--cobalt)}
html.js .lab-item.rv:not(.in) .b-track i{transform:scaleX(0)}
.exp-head{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:24px 56px;align-items:center;margin-bottom:clamp(24px,4vw,48px)}
.exp-head .sub{margin-bottom:0}

.timeline{position:relative;padding-left:clamp(22px,3vw,36px)}
.spine{position:absolute;left:0;top:24px;bottom:0;width:3px;background:var(--rule)}
.spine i{display:block;height:100%;background:var(--cobalt);transform-origin:top}
.jobs{list-style:none;margin:0;padding:0}
.job{display:grid;grid-template-columns:minmax(110px,180px) minmax(0,1fr);gap:8px 32px;padding-block:24px;border-top:1px solid var(--rule)}
.year{font:800 clamp(30px,3.4vw,46px)/1 var(--display);font-stretch:118%;color:var(--cobalt);font-variant-numeric:tabular-nums;transition:color .8s var(--e) .2s}
html.js .job.rv:not(.in) .year{color:var(--rule)}
.job-head{font:800 22px/1.2 var(--display);font-stretch:110%;margin:0}
.job-role{margin:2px 0 8px;font-size:15px;color:var(--ink-2);font-weight:600}
.job-text{margin:0;max-width:68ch}
.extras{margin:32px 0 0;padding:24px 0 0 20px;border-top:2px solid var(--ink);color:var(--ink-2)}
.extras li{margin-bottom:6px}

.posts{list-style:none;margin:0;padding:0}
.post{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 24px;padding-block:20px;border-top:1px solid var(--rule);text-decoration:none}
.post:hover .post-title{text-decoration:underline}
.post-title{font:800 21px/1.25 var(--display);font-stretch:108%}
.post-desc{grid-column:1;color:var(--ink-2);max-width:70ch}
.post-date{grid-column:2;grid-row:1;color:var(--ink-2);font-size:15px;white-space:nowrap}

@media (max-width:820px){
  .exp-head{grid-template-columns:minmax(0,1fr)}
  .top{grid-template-columns:minmax(0,1fr)}
  .field{height:260px;margin-top:-8px}
  .card{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:680px){
  .lab{grid-template-columns:minmax(0,1fr)}
  .job{grid-template-columns:minmax(0,1fr)}
  .post{grid-template-columns:minmax(0,1fr)}
  .post-date{grid-column:1;grid-row:auto}
}
</style>
