<script setup lang="ts">
import { type Shape, sampleShape } from '~/utils/shapes'

// Thousands of points that assemble into the output of the pipeline on screen, flee the pointer,
// and collapse into the machine's rail as the hero scrolls away. Decorative only.
const props = defineProps<{ shape: Shape }>()
const box = ref<HTMLElement>()
let setShape: ((s: Shape) => void) | undefined
let stop = () => {}

watch(() => props.shape, s => setShape?.(s))

const vert = /* glsl */`
attribute vec3 aFrom; attribute vec3 aTo; attribute vec3 aRail; attribute float aDelay; attribute float aSun; attribute float aSize;
uniform float uMix, uRail, uTime, uPx, uPull; uniform vec2 uMouse;
varying float vSun;
float ex(float t){ return t >= 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * t); }
void main(){
  vec3 p = mix(aFrom, aTo, ex(clamp((uMix - aDelay * .35) / .65, 0., 1.)));
  p.xy += .014 * vec2(sin(uTime * .7 + aDelay * 40.), cos(uTime * .9 + aDelay * 31.));
  p = mix(p, aRail, smoothstep(0., 1., clamp((uRail - aDelay * .3) / .7, 0., 1.)));
  vec2 d = p.xy - uMouse;
  p.xy += normalize(d + 1e-5) * uPull * .32 * exp(-dot(d, d) * 10.);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  gl_PointSize = aSize * uPx;
  vSun = aSun;
}`
const frag = /* glsl */`
varying float vSun;
void main(){
  float d = length(gl_PointCoord - .5);
  if (d > .5) discard;
  gl_FragColor = vec4(mix(vec3(1.), vec3(1., .784, .239), vSun), smoothstep(.5, .15, d));
}`

onMounted(async () => {
  const el = box.value
  if (!el)
    return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const THREE = await import('three')
  let renderer: InstanceType<typeof THREE.WebGLRenderer>
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
  }
  catch {
    return // no WebGL: the hero simply has no field
  }
  const n = innerWidth < 700 ? 2400 : 5200
  const geo = new THREE.BufferGeometry()
  const from = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2
    const r = 1.4 + Math.random() * 1.6
    from.set([Math.cos(a) * r * 1.4, Math.sin(a) * r, 0], i * 3)
  }
  let to = sampleShape(props.shape, n)
  const delay = Float32Array.from({ length: n }, () => Math.random())
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3))
  geo.setAttribute('aFrom', new THREE.BufferAttribute(from, 3))
  geo.setAttribute('aTo', new THREE.BufferAttribute(to, 3))
  geo.setAttribute('aRail', new THREE.BufferAttribute(sampleShape('rail', n), 3))
  geo.setAttribute('aDelay', new THREE.BufferAttribute(delay, 1))
  geo.setAttribute('aSun', new THREE.BufferAttribute(Float32Array.from({ length: n }, () => Math.random() < 0.07 ? 1 : 0), 1))
  geo.setAttribute('aSize', new THREE.BufferAttribute(Float32Array.from({ length: n }, () => 1.3 + Math.random() * 2), 1))
  const uniforms = { uMix: { value: reduced ? 1 : 0 }, uRail: { value: 0 }, uTime: { value: 0 }, uPx: { value: 1 }, uPull: { value: 0 }, uMouse: { value: new THREE.Vector2(9, 9) } }
  const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true, depthWrite: false })
  const scene = new THREE.Scene()
  scene.add(new THREE.Points(geo, mat))
  const cam = new THREE.OrthographicCamera(-1, 1, 1.2, -1.2, -1, 1)
  el.appendChild(renderer.domElement)

  let half = 1
  function resize() {
    const w = el!.clientWidth
    const h = el!.clientHeight
    const dpr = Math.min(devicePixelRatio, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h)
    half = 1.2 * w / h
    cam.left = -half
    cam.right = half
    cam.updateProjectionMatrix()
    uniforms.uPx.value = dpr * Math.min(1, h / 420 + 0.2)
  }
  resize()

  // where every point is right now, so a new shape starts from there instead of jumping
  function settle() {
    const k = uniforms.uMix.value
    for (let i = 0; i < n; i++) {
      const t = Math.min(Math.max((k - delay[i] * 0.35) / 0.65, 0), 1)
      const e = t >= 1 ? 1 : 1 - 2 ** (-10 * t)
      for (let j = 0; j < 2; j++) from[i * 3 + j] += (to[i * 3 + j] - from[i * 3 + j]) * e
    }
  }
  setShape = (s) => {
    settle()
    to = sampleShape(s, n)
    geo.attributes.aFrom.needsUpdate = true
    ;(geo.attributes.aTo as InstanceType<typeof THREE.BufferAttribute>).array.set(to)
    geo.attributes.aTo.needsUpdate = true
    uniforms.uMix.value = reduced ? 1 : 0
    if (reduced)
      renderer.render(scene, cam)
  }

  if (reduced) {
    renderer.render(scene, cam)
    const ro = new ResizeObserver(() => {
      resize()
      renderer.render(scene, cam)
    })
    ro.observe(el)
    stop = () => {
      ro.disconnect()
      renderer.dispose()
      geo.dispose()
      mat.dispose()
    }
    return
  }

  let pull = 0
  let mouse = false
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    uniforms.uMouse.value.set(((e.clientX - r.left) / r.width * 2 - 1) * half, -((e.clientY - r.top) / r.height * 2 - 1) * 1.2)
    mouse = true
  }
  const onLeave = () => (mouse = false)
  el.parentElement?.addEventListener('pointermove', onMove)
  el.parentElement?.addEventListener('pointerleave', onLeave)

  let raf = 0
  let last = performance.now()
  let started = last + 250
  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    uniforms.uTime.value += dt
    if (now > started)
      uniforms.uMix.value = Math.min(uniforms.uMix.value + dt / 1.8, 1)
    pull += ((mouse ? 1 : 0) - pull) * Math.min(dt * 6, 1)
    uniforms.uPull.value = pull
    const r = el!.getBoundingClientRect()
    uniforms.uRail.value = Math.min(Math.max(-r.top / (r.height * 0.9), 0), 1)
    renderer.render(scene, cam)
    raf = requestAnimationFrame(frame)
  }
  const run = (on: boolean) => {
    cancelAnimationFrame(raf)
    if (on) {
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
  }
  const io = new IntersectionObserver(([e]) => run(e.isIntersecting && !document.hidden))
  io.observe(el)
  const onVis = () => run(!document.hidden && el.getBoundingClientRect().bottom > 0)
  document.addEventListener('visibilitychange', onVis)
  const ro = new ResizeObserver(resize)
  ro.observe(el)
  started = performance.now() + 250

  stop = () => {
    run(false)
    io.disconnect()
    ro.disconnect()
    document.removeEventListener('visibilitychange', onVis)
    el.parentElement?.removeEventListener('pointermove', onMove)
    el.parentElement?.removeEventListener('pointerleave', onLeave)
    renderer.dispose()
    geo.dispose()
    mat.dispose()
  }
})

onBeforeUnmount(() => stop())
</script>

<template>
  <div ref="box" class="field" aria-hidden="true" />
</template>

<style scoped>
.field{position:relative;width:100%;height:100%;min-height:240px}
.field :deep(canvas){position:absolute;inset:0;display:block}
</style>
