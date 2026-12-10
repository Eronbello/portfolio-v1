<script lang="ts" setup>
import { work } from '~/data'

definePageMeta({ key: r => r.fullPath })

const route = useRoute()
const slug = String(route.params.slug)
const i = work.findIndex(w => w.slug === slug)
const item = work[i]
if (!item)
  throw createError({ statusCode: 404, statusMessage: 'Case study not found', fatal: true })
const next = work[(i + 1) % work.length]
const n = item.kind === 'issue' ? 5 : 4

const { data: doc } = await useAsyncData(`work-${slug}`, () => queryContent('/work', slug).findOne())

useHead({
  title: item.name,
  meta: [{ name: 'description', content: item.line }],
})
// link previews (LinkedIn, Slack) read og:url, so each case study names its own page
const url = `https://eron.vercel.app/work/${slug}`
useSeoMeta({
  ogUrl: url,
  ogTitle: `${item.name}: case study by Eron Bello`,
  ogDescription: item.line,
  twitterUrl: url,
  twitterTitle: `${item.name}: case study by Eron Bello`,
  twitterDescription: item.line,
})
defineOgImageComponent('About', {
  headline: 'Case study by Eron Bello',
  title: item.name,
  description: item.line,
  link: '/eron.jpeg',
})

// the preview replays the pipeline once, then rests on the result
const s = ref(9)
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  s.value = -1
  setTimeout(() => {
    timer = setInterval(() => {
      s.value++
      if (s.value >= n)
        clearInterval(timer)
    }, 850)
  }, 700)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <article v-if="item">
    <header class="cobalt top">
      <div class="wrap grid">
        <div>
          <NuxtLink to="/#work" class="back">
            All work
          </NuxtLink>
          <h1 class="h-display name" :style="{ viewTransitionName: `name-${item.slug}` }">
            {{ item.name }}
          </h1>
          <p class="lede line">
            {{ item.line }}
          </p>
          <div class="result">
            <CountUp class="fig" :value="item.figure" />
            <span class="label">{{ item.figureLabel }}</span>
          </div>
        </div>
        <MachinePreview :kind="item.kind" :s="s" :n="n" class="vis" :style="{ viewTransitionName: `vis-${item.slug}` }" />
      </div>
    </header>
    <div class="wrap facts">
      <div>
        <span class="k">Status</span>
        <span>{{ item.status }}</span>
      </div>
      <div>
        <span class="k">Stack</span>
        <span>{{ item.stack }}</span>
      </div>
      <a v-if="item.url" :href="item.url" rel="noopener" target="_blank" class="visit">Visit {{ item.url.replace('https://', '') }}</a>
    </div>
    <div class="wrap body">
      <ContentRenderer v-if="doc" :value="doc" class="prose-case" />
    </div>
    <NuxtLink :to="`/work/${next.slug}`" class="next">
      <span class="wrap next-in">
        <span class="k">Next case study</span>
        <span class="h-display next-name">{{ next.name }}</span>
        <span class="next-line">{{ next.line }}</span>
      </span>
    </NuxtLink>
  </article>
</template>

<style scoped>
.top{padding-block:clamp(28px,4vw,56px) clamp(40px,6vw,80px)}
.grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:32px 56px;align-items:center}
.back{font-weight:600;display:inline-block;padding:8px 0}
.name{font-size:clamp(48px,7.4vw,104px);margin:12px 0 16px}
.line{color:color-mix(in srgb,var(--on-cobalt) 88%,transparent)}
.result{display:grid;gap:6px;margin-top:32px;padding-top:24px;border-top:2px solid color-mix(in srgb,var(--on-cobalt) 30%,transparent)}
.fig{font:800 clamp(40px,5vw,68px)/1 var(--display);font-stretch:120%;letter-spacing:-.02em;color:var(--sun);white-space:nowrap}
.label{font-size:15px;max-width:34ch;color:color-mix(in srgb,var(--on-cobalt) 80%,transparent)}
.vis{background:var(--cobalt-deep);border-radius:24px;padding:20px;height:min(420px,70vw)}
.facts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr) auto;gap:16px 40px;align-items:start;padding-block:28px;border-bottom:1px solid var(--rule)}
.facts>div{display:grid;gap:4px}
.k{font-size:14px;color:var(--ink-2);font-weight:600}
.visit{font-weight:700;align-self:center}
.body{padding-block:24px 88px}
.prose-case{max-width:70ch}
.prose-case :deep(h2){font:800 clamp(26px,2.6vw,34px)/1.15 var(--display);font-stretch:112%;margin:56px 0 14px}
.prose-case :deep(p),.prose-case :deep(li){color:var(--ink);font-size:18px;line-height:1.6}
.prose-case :deep(ul){padding-left:20px}
.prose-case :deep(li){margin-bottom:10px}
.prose-case :deep(strong){font-weight:700}
.prose-case :deep(table){border-collapse:collapse;width:100%;font-size:16px;display:block;overflow-x:auto;margin-block:8px 16px}
.prose-case :deep(th),.prose-case :deep(td){text-align:left;padding:12px 20px 12px 0;border-bottom:1px solid var(--rule);font-variant-numeric:tabular-nums}
.prose-case :deep(th){border-bottom:2px solid var(--ink)}
.next{display:block;background:var(--ink);color:#fff;text-decoration:none;padding-block:clamp(48px,7vw,96px)}
.next-in{display:grid;gap:10px}
.next .k{color:rgba(255,255,255,.7)}
.next-name{font-size:clamp(44px,8vw,120px);transition:transform .6s var(--e),color .3s}
.next-line{color:rgba(255,255,255,.78);max-width:60ch;font-size:18px}
@media (hover:hover){.next:hover .next-name{transform:translateX(14px);color:var(--sun)}}
@media (max-width:820px){
  .grid,.facts{grid-template-columns:minmax(0,1fr)}
  .vis{height:340px}
}
</style>
