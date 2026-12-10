<script setup lang="ts">
import type { Pipeline } from '~/data'

const props = defineProps<{ pipelines: Pipeline[] }>()
const emit = defineEmits<{ pipe: [kind: Pipeline['kind']] }>()

const p = ref(0)
const s = ref(-1) // -1 waiting at the input, 0..n-1 at a station, n finished
const auto = ref(true)
const paused = ref(false)
const pipe = computed(() => props.pipelines[p.value])
const n = computed(() => pipe.value.stations.length)
const at = computed(() => Math.min(Math.max(s.value, 0), n.value - 1))
watch(pipe, x => emit('pipe', x.kind))
const current = computed(() => s.value >= 0 && s.value < n.value ? pipe.value.stations[s.value] : null)

let timer: ReturnType<typeof setTimeout> | undefined
let visible = true
let reduced = false
let first = true

function schedule() {
  clearTimeout(timer)
  if (reduced || !visible || paused.value)
    return
  // the first run waits for the page intro to finish
  const wait = first ? 1500 : s.value < 0 ? 600 : s.value < n.value ? 1300 : 4200
  first = false
  timer = setTimeout(tick, wait)
}

function tick() {
  if (s.value < n.value) {
    s.value++
  }
  else if (auto.value) {
    p.value = (p.value + 1) % props.pipelines.length
    s.value = -1
  }
  else {
    return
  }
  schedule()
}

function choose(i: number) {
  auto.value = false
  p.value = i
  s.value = reduced ? n.value : -1
  schedule()
}

function togglePause() {
  paused.value = !paused.value
  if (!paused.value && s.value >= n.value)
    auto.value = true
  schedule()
}

function onKey(e: KeyboardEvent, i: number) {
  const len = props.pipelines.length
  const next = e.key === 'ArrowRight' ? (i + 1) % len : e.key === 'ArrowLeft' ? (i - 1 + len) % len : -1
  if (next < 0)
    return
  e.preventDefault()
  choose(next)
  document.getElementById(`tab-${props.pipelines[next].id}`)?.focus()
}

const root = ref<HTMLElement>()
let io: IntersectionObserver | undefined

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    s.value = n.value
    return
  }
  io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    schedule()
  })
  if (root.value)
    io.observe(root.value)
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  io?.disconnect()
})
</script>

<template>
  <div ref="root" class="machine">
    <div class="controls">
      <div class="tabs" role="tablist" aria-label="Pipelines I built">
        <button
          v-for="(x, i) in pipelines"
          :id="`tab-${x.id}`"
          :key="x.id"
          role="tab"
          type="button"
          :aria-selected="i === p"
          :tabindex="i === p ? 0 : -1"
          :aria-controls="`panel-${x.id}`"
          class="tab"
          @click="choose(i)"
          @keydown="onKey($event, i)"
        >
          {{ x.tab }}
        </button>
      </div>
      <button type="button" class="pause" :aria-pressed="paused" @click="togglePause">
        {{ paused ? 'Play' : 'Pause' }}
      </button>
    </div>

    <div
      :id="`panel-${pipe.id}`"
      class="rig"
      :class="{ running: s >= 0 && s < n && !paused }"
      role="tabpanel"
      :aria-labelledby="`tab-${pipe.id}`"
      :style="{ '--n': n, '--i': at }"
    >
      <div class="head">
        <span class="in-label">{{ pipe.input }}</span>
        <div class="line">
          <div class="rail" aria-hidden="true" />
          <ol class="track">
            <li
              v-for="(st, i) in pipe.stations"
              :key="`${pipe.id}-${st.name}`"
              class="station"
              :class="{ on: s === i, done: s > i }"
              :style="{ '--k': i }"
            >
              <span class="node" aria-hidden="true" />
              <span class="st-name">{{ st.name }}</span>
              <span class="st-tool">{{ st.tool }}</span>
            </li>
          </ol>
          <span class="token" :class="{ gone: s < 0 || s >= n }" aria-hidden="true" />
        </div>
        <p class="now-step" aria-hidden="true">
          <template v-if="current">
            <b>{{ current.name }}</b> {{ current.tool }}
          </template>
          <template v-else-if="s >= n">
            <b>Done.</b> Measured, not estimated.
          </template>
          <template v-else>
            <b>Input</b> {{ pipe.input }}
          </template>
        </p>
      </div>

      <div class="stage">
        <MachinePreview :key="pipe.id" :kind="pipe.kind" :s="s" :n="n" class="preview" />
        <div class="out" aria-live="polite">
          <template v-if="s >= n">
            <CountUp :key="`f-${pipe.id}`" class="figure" :value="pipe.figure" />
            <span class="result">{{ pipe.result }}</span>
            <span class="note">{{ pipe.note }}</span>
          </template>
          <template v-else>
            <span class="figure ghost" aria-hidden="true">{{ pipe.figure.replace(/\d/g, '0') }}</span>
            <span class="wait">Running {{ Math.max(s, 0) }} of {{ n }} steps</span>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.machine{--e:cubic-bezier(.16,1,.3,1);display:grid;gap:20px}
.controls{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px}
.tabs{display:flex;flex-wrap:wrap;gap:8px}
.tab,.pause{font:600 15px/1 var(--text);color:var(--on-cobalt);background:transparent;border:1.5px solid color-mix(in srgb,var(--on-cobalt) 40%,transparent);border-radius:999px;min-height:44px;padding:0 18px;cursor:pointer;transition:background .18s,color .18s,border-color .18s,transform .18s var(--e)}
.tab:hover,.pause:hover{border-color:var(--on-cobalt)}
.tab:active,.pause:active{transform:scale(.96)}
.tab[aria-selected="true"]{background:var(--on-cobalt);color:var(--cobalt);border-color:var(--on-cobalt)}
.pause{border-style:dashed}
.tab:focus-visible,.pause:focus-visible{outline:3px solid var(--sun);outline-offset:3px}

.rig{display:grid;gap:8px;background:var(--cobalt-deep);border-radius:24px;padding:clamp(18px,2.6vw,32px);overflow:hidden}
.head{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 24px;align-items:start}
.in-label{font-weight:700;font-size:15px;padding-top:7px;max-width:12ch;line-height:1.3}
.line{position:relative;padding-top:4px}
.rail{position:absolute;left:0;right:0;top:18px;height:4px;border-radius:2px;background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--on-cobalt) 45%,transparent) 0 14px,transparent 14px 24px);background-size:24px 4px;transform-origin:left}
.running .rail{animation:belt .6s linear infinite}
@keyframes belt{to{background-position:24px 0}}
.track{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));position:relative}
.station{display:grid;justify-items:center;text-align:center;gap:4px;padding:0 6px;animation:rise .7s var(--e) both;animation-delay:calc(var(--k) * 60ms)}
.node{width:32px;height:32px;border-radius:50%;background:var(--cobalt-deep);border:3px solid color-mix(in srgb,var(--on-cobalt) 55%,transparent);transition:background .3s var(--e),border-color .3s var(--e),transform .45s var(--e)}
.station.done .node{background:var(--on-cobalt);border-color:var(--on-cobalt)}
.station.on .node{background:var(--sun);border-color:var(--sun);transform:scale(1.22)}
.st-name{font:800 16px/1.1 var(--display);font-stretch:112%;color:color-mix(in srgb,var(--on-cobalt) 65%,transparent);transition:color .3s;margin-top:6px}
.station.on .st-name,.station.done .st-name{color:var(--on-cobalt)}
.st-tool{font-size:13px;line-height:1.35;color:color-mix(in srgb,var(--on-cobalt) 75%,transparent);max-width:17ch}
.token{position:absolute;top:12px;left:calc((var(--i) + .5) / var(--n) * 100%);width:16px;height:16px;margin-left:-8px;border-radius:3px;rotate:45deg;background:var(--cobalt-deep);border:3px solid var(--on-cobalt);transition:left 1s cubic-bezier(.65,0,.35,1),opacity .3s;z-index:2}
.token.gone{opacity:0}
.now-step{display:none;grid-column:1/-1;margin:6px 0 0;font-size:14px;color:color-mix(in srgb,var(--on-cobalt) 85%,transparent)}
.now-step b{color:var(--on-cobalt);margin-right:4px}

.stage{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:28px;align-items:center;margin-top:18px;padding-top:22px;border-top:2px solid color-mix(in srgb,var(--on-cobalt) 18%,transparent)}
.preview{background:color-mix(in srgb,var(--on-cobalt) 9%,transparent);border-radius:18px;padding:18px;animation:rise .7s var(--e) both}
.out{display:grid;align-content:center;gap:8px;min-height:180px}
.figure{font:800 clamp(44px,5.4vw,76px)/1 var(--display);font-stretch:120%;letter-spacing:-.025em;color:var(--sun);white-space:nowrap;font-variant-numeric:tabular-nums;animation:stamp .6s var(--e) both}
.figure.ghost{color:color-mix(in srgb,var(--on-cobalt) 16%,transparent);animation:none}
.result{font-size:18px;font-weight:600;color:var(--on-cobalt);line-height:1.3;max-width:26ch;animation:rise .6s var(--e) .12s both}
.note{font-size:14px;color:color-mix(in srgb,var(--on-cobalt) 72%,transparent);animation:rise .6s var(--e) .22s both}
.wait{font-size:15px;color:color-mix(in srgb,var(--on-cobalt) 70%,transparent)}
@keyframes rise{from{opacity:0;transform:translateY(14px)}}
@keyframes stamp{from{opacity:0;transform:scale(.92) translateY(8px)}}

@media (max-width:820px){
  .head{grid-template-columns:minmax(0,1fr)}
  .in-label{max-width:none;padding-top:0}
  .st-name,.st-tool{display:none}
  .station{padding:0}
  .now-step{display:block;min-height:2.7em}
  .stage{grid-template-columns:minmax(0,1fr);gap:18px;margin-top:8px}
  .out{min-height:0}
}
@media (prefers-reduced-motion:reduce){
  .running .rail{animation:none}
  .token,.node{transition:none}
  .station,.preview,.figure,.result,.note{animation:none}
}
</style>
