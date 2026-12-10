<script setup lang="ts">
// The output each pipeline builds, layer by layer, as the token passes the stations. Decorative: the text beside it says the same.
const props = defineProps<{ kind: 'photo' | 'wave' | 'chat' | 'issue'; s: number; n: number }>()
const at = (k: number) => props.s >= k
const done = computed(() => props.s >= props.n)
const bars = [0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.8, 0.55, 0.95, 0.6, 0.75, 0.45]
</script>

<template>
  <div class="screen" aria-hidden="true">
    <!-- Kamly: the ad assembles inside a phone -->
    <div v-if="kind === 'photo'" class="phone">
      <div class="l scene" :class="{ on: at(2) }">
        <svg viewBox="0 0 100 120" class="mouse">
          <ellipse cx="50" cy="104" rx="30" ry="6" fill="rgba(10,20,64,.25)" />
          <path d="M28 92 C22 48 32 18 50 16 C68 18 78 48 72 92 C62 102 38 102 28 92Z" fill="#0A1440" />
          <path d="M50 16 V44 M30 40 H70" stroke="#FFC83D" stroke-width="3" fill="none" />
        </svg>
      </div>
      <div class="l script" :class="{ on: at(0) && !at(2) }">
        <span>1 Desk, morning light</span><span>2 Click, close-up</span><span>3 Hand, scroll</span>
      </div>
      <div class="l wave" :class="{ on: at(1) }">
        <i v-for="(b, i) in bars" :key="i" :style="{ '--h': b, '--d': `${i * 70}ms` }" />
      </div>
      <div class="l cap" :class="{ on: at(3) }">
        <b>Click.</b><b>Scroll.</b><b>Done.</b>
      </div>
      <div class="l prog" :class="{ on: at(3) }">
        <i />
      </div>
      <span class="l badge" :class="{ on: done }">13 s · 9:16</span>
    </div>

    <!-- Clipa: a wide shot, cropped to the speaker -->
    <div v-else-if="kind === 'wave'" class="clip">
      <div class="wide" :class="{ dim: at(3) }">
        <span class="who a"><i /></span>
        <span class="who b"><i /></span>
        <span class="l crop" :class="{ on: at(2) }" />
      </div>
      <div class="l lines" :class="{ on: at(0) }">
        <span><b>A</b> so the trick is to measure first</span>
        <span><b>B</b> and only then pick the model</span>
      </div>
      <div class="l tl" :class="{ on: at(1) }">
        <i style="left:12%;width:18%" /><i style="left:58%;width:24%" />
      </div>
    </div>

    <!-- Meu Sócio: a grounded WhatsApp answer -->
    <div v-else-if="kind === 'chat'" class="chat">
      <span class="msg in">Do you open on Sunday?</span>
      <div class="chips">
        <span class="l chip" :class="{ on: at(0) }">Rule: opening hours</span>
        <span class="l chip" :class="{ on: at(1) }">Cache: no match</span>
        <span class="l chip fact" :class="{ on: at(2) }">Fact: Sun 10:00–16:00</span>
      </div>
      <span class="l typing" :class="{ on: at(3) && !done }"><i /><i /><i /></span>
      <span class="l msg out" :class="{ on: done }">Yes, on Sundays from <mark>10 am to 4 pm</mark>.</span>
    </div>

    <!-- Agent queue: one change, checked and shipped -->
    <div v-else class="pr">
      <span class="pr-title">Refund a Pix payment from the panel</span>
      <span class="l row" :class="{ on: at(0) }"><b class="ok" />Spec is clear</span>
      <span class="l row diff" :class="{ on: at(1) }"><b class="ok" /><em class="add">+214</em><em class="del">−38</em><span class="bar"><i class="g" /><i class="r" /></span></span>
      <span class="l row" :class="{ on: at(2) }"><b class="ok" /><CountUp v-if="at(2)" value="1,077 tests" /> and 27 browser specs pass</span>
      <span class="l row" :class="{ on: at(3) }"><b class="ok" />Reviewer agent approved</span>
      <span class="l ship" :class="{ on: at(4) }">Deployed</span>
    </div>
  </div>
</template>

<style scoped>
.screen{--e:cubic-bezier(.16,1,.3,1);height:100%;min-height:270px;display:grid;place-items:center;font-size:13px;line-height:1.35;color:var(--ink)}
.l{opacity:0;transform:translateY(10px);transition:opacity .45s var(--e),transform .6s var(--e)}
.l.on{opacity:1;transform:none}

/* phone */
.phone{position:relative;width:150px;height:266px;border-radius:24px;background:linear-gradient(160deg,#FFE7A6,#FFC83D 55%,#F2A93B);border:6px solid #0A1440;overflow:hidden}
.scene{position:absolute;inset:0;display:grid;place-items:center}
.scene.on .mouse{animation:ken 6s ease-in-out infinite alternate}
.mouse{width:96px}
@keyframes ken{to{transform:scale(1.1) translateY(-4px)}}
.script{position:absolute;inset:18px 12px auto;display:grid;gap:6px;background:#fff;border-radius:10px;padding:10px;font-size:12px;font-weight:600}
.wave{position:absolute;left:12px;right:12px;bottom:34px;height:26px;display:flex;align-items:center;gap:3px}
.wave i{flex:1;height:100%;background:#0A1440;border-radius:2px;transform:scaleY(var(--h));transform-origin:center}
.wave.on i{animation:talk .7s ease-in-out var(--d) infinite alternate}
@keyframes talk{from{transform:scaleY(calc(var(--h) * .35))}}
.cap{position:absolute;left:0;right:0;top:44px;text-align:center;font:800 13px/1 var(--display);font-stretch:100%;color:#0A1440;white-space:nowrap}
.cap b{display:inline-block;margin:0 2px;opacity:0}
.cap.on b{animation:word .5s var(--e) forwards}
.cap.on b:nth-child(2){animation-delay:.45s}
.cap.on b:nth-child(3){animation-delay:.9s}
@keyframes word{from{opacity:0;transform:translateY(8px) scale(.9)}to{opacity:1;transform:none}}
.prog{position:absolute;left:12px;right:12px;bottom:14px;height:4px;border-radius:2px;background:rgba(10,20,64,.2);overflow:hidden}
.prog i{display:block;height:100%;width:100%;background:#0A1440;transform-origin:left;transform:scaleX(0)}
.prog.on i{transition:transform 2.6s linear;transform:scaleX(1)}
.badge{position:absolute;right:8px;top:8px;background:#0A1440;color:#FFC83D;font-weight:700;font-size:12px;padding:3px 8px;border-radius:999px}

/* clip */
.clip{width:min(100%,320px);display:grid;gap:10px}
.wide{position:relative;aspect-ratio:16/9;border-radius:12px;background:#F4F6FC;overflow:hidden;display:flex;justify-content:space-around;align-items:flex-end;padding-top:20px}
.who{position:relative;width:30%;height:78%;display:grid;justify-items:center}
.who::before{content:"";width:46%;aspect-ratio:1;border-radius:50%;background:#0A1440}
.who::after{content:"";position:absolute;bottom:0;width:100%;height:52%;border-radius:40% 40% 0 0;background:#2340D9}
.who.b::after{background:#3B4570}
.who i{position:absolute;top:-6px;width:58%;aspect-ratio:1;border-radius:50%;border:2px solid #FFC83D;opacity:0}
.wide:has(.crop.on) .who i{animation:speak 3.2s infinite}
.wide:has(.crop.on) .who.b i{animation-delay:1.6s}
@keyframes speak{0%,45%{opacity:1}50%,100%{opacity:0}}
.crop{position:absolute;top:0;bottom:0;width:31.6%;left:8%;border:3px solid #FFC83D;border-radius:4px;transition:opacity .45s var(--e),box-shadow .6s var(--e)}
.crop.on{animation:follow 3.2s cubic-bezier(.65,0,.35,1) infinite}
.wide.dim .crop{box-shadow:0 0 0 400px rgba(10,20,64,.55)}
@keyframes follow{0%,40%{left:8%}50%,90%{left:60.4%}100%{left:8%}}
.lines{display:grid;gap:4px;background:#fff;border-radius:10px;padding:8px 10px}
.lines b{display:inline-block;width:16px;color:#2340D9}
.tl{position:relative;height:10px;border-radius:5px;background:rgba(255,255,255,.35)}
.tl i{position:absolute;top:0;bottom:0;border-radius:5px;background:#FFC83D;transform-origin:left;transform:scaleX(0);transition:transform .7s var(--e)}
.tl.on i{transform:scaleX(1)}
.tl.on i+i{transition-delay:.15s}

/* chat */
.chat{width:min(100%,300px);display:grid;gap:10px;background:#E9EEF9;border-radius:16px;padding:14px}
.msg{max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px}
.msg.in{background:#fff;justify-self:start;border-bottom-left-radius:4px}
.msg.out{background:#2340D9;color:#fff;justify-self:end;border-bottom-right-radius:4px}
.msg mark{background:#FFC83D;color:#0A1440;border-radius:3px;padding:0 2px}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{font-size:12px;font-weight:600;border:1.5px solid #0A1440;border-radius:999px;padding:2px 8px}
.chip.fact{background:#FFC83D;border-color:#FFC83D}
.typing{justify-self:end;display:flex;gap:4px;background:#2340D9;padding:10px 12px;border-radius:14px}
.typing i{width:6px;height:6px;border-radius:50%;background:#fff;animation:dot 1s infinite}
.typing i:nth-child(2){animation-delay:.15s}
.typing i:nth-child(3){animation-delay:.3s}
@keyframes dot{50%{transform:translateY(-4px);opacity:.5}}

/* pr */
.pr{width:min(100%,320px);display:grid;gap:9px;background:#fff;border-radius:14px;padding:16px;position:relative}
.pr-title{font:800 15px/1.25 var(--display);font-stretch:108%;padding-bottom:6px;border-bottom:1px solid #D5DBEE}
.row{display:flex;align-items:center;gap:8px;font-size:13.5px}
.ok{width:16px;height:16px;flex:none;border-radius:50%;background:#2340D9;position:relative}
.ok::after{content:"";position:absolute;left:5px;top:3px;width:4px;height:7px;border:solid #fff;border-width:0 2px 2px 0;rotate:45deg}
.add{color:#1F7A3A;font-style:normal;font-weight:700}
.del{color:#B3261E;font-style:normal;font-weight:700}
.bar{flex:1;display:flex;height:6px;border-radius:3px;overflow:hidden;background:#EEF1FA}
.bar i{height:100%;transform-origin:left;transform:scaleX(0);transition:transform .8s var(--e)}
.bar .g{width:85%;background:#1F7A3A}
.bar .r{width:15%;background:#B3261E}
.diff.on .bar i{transform:scaleX(1)}
.ship{justify-self:start;background:#FFC83D;font:800 14px/1 var(--display);font-stretch:110%;padding:8px 12px;border-radius:8px;transform:translateY(10px) rotate(-4deg)}
.ship.on{transform:rotate(-4deg)}

@media (prefers-reduced-motion:reduce){
  .l{transition:none}
  .scene.on .mouse,.wave.on i,.cap.on b,.crop.on,.wide:has(.crop.on) .who i,.typing i{animation:none}
  .cap b{opacity:1}
  .crop.on{left:8%}
  .prog.on i{transition:none}
}
</style>
