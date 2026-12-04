import{p as h,f as b}from"./fs-CC7hDTvM.js";import{designSpecFromGemini as Ot,chatGemini as Rt}from"./geminiStudio-B2mhL-ok.js";import{geminiConfigured as ln,generateGeminiBrief as cn,generateGeminiImage as dn,listGeminiModels as un,probeGeminiModelsQuota as pn,testGemini as hn}from"./geminiStudio-B2mhL-ok.js";function xt(t){const e=new Error(`Không thể chạy "${t}" trong trình duyệt — bản web chỉ tạo mã nguồn & giao diện.`);return e.code="ENOENT",e}function Gt(t,e,n,i){const a=typeof n=="function"?n:i;return setTimeout(()=>a?.(xt(t),{stdout:"",stderr:""}),0),{on(){},kill(){}}}function tt(t){const e={};return setTimeout(()=>e.error?.(xt(t)),0),{pid:0,on(n,i){return e[n]=i,this},unref(){},kill(){},stdout:null,stderr:null}}function Ht(t){return(...e)=>new Promise((n,i)=>{t(...e,(a,s)=>a?i(a):n(s))})}const jt={435:`<!-- Lucian UX/UI Prompt #435 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#435 -->
<!--
Element: Toast notifications
ID: 435 · Category: Alerts & Feedback · Tags: toast, notification, stack, swipe, undo, spring, auto-dismiss
What it does: Press Save and a toast springs up from below, a check draws itself and a thin time bar runs down. Press again and toasts stack like a deck (up to three); hover and they fan out while the timers pause. Flick one sideways or press × to dismiss, and Undo turns the toast into “Undone”.
How to use it: Press Save a few times, then hover the toasts. Swipe one sideways to dismiss
Footprint: fixed size, square
Needs: tokens.css (the --ux-* theme tokens and the .ux base). Map the tokens to the project's theme variables.
Live demo: https://lucianlabs.dev/uxui-prompt/#435
-->
<style>
.u435{position:relative;width:340px;height:300px}
.u435-tr{position:absolute;left:50%;top:46px;height:40px;padding:0 22px;border:0;border-radius:999px;background:var(--ux-surface);box-shadow:0 0 0 1px var(--ux-line-2),0 6px 14px -8px var(--ux-shadow-strong);font-size:14px;font-weight:650;color:var(--ux-ink);transform:translateX(-50%) scale(var(--k,1));transition:transform .45s cubic-bezier(.34,1.7,.5,1),box-shadow .2s}
.u435-tr:hover{box-shadow:0 0 0 1px color-mix(in srgb,var(--ux-ink) 28%,transparent),0 8px 18px -8px var(--ux-shadow-strong)}
.u435-tr:active{--k:.92;transition:transform .1s var(--ux-ease)}
.u435 .u435-tr:focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.u435-rg{position:absolute;left:22px;right:22px;bottom:20px;height:76px}
.u435-t{position:absolute;left:0;right:0;bottom:0;height:56px;display:flex;align-items:center;gap:11px;padding:0 8px 0 14px;border-radius:16px;background:var(--ux-surface);background:light-dark(var(--ux-surface),var(--ux-surface-2));box-shadow:0 0 0 1px var(--ux-line-2),0 14px 30px -14px var(--ux-shadow-strong),0 2px 6px -2px var(--ux-shadow);transform-origin:50% 100%;transform:translate3d(var(--x,0px),var(--y,0px),0) scale(var(--s,1));opacity:var(--o,1);transition:transform .62s cubic-bezier(.3,1.42,.52,1),opacity .3s var(--ux-ease);touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab}
.u435-t.is-drag{transition:opacity .3s var(--ux-ease);cursor:grabbing}
.u435-t>*{transition:opacity .25s var(--ux-ease)}
.u435-t.is-back>*{opacity:0}
.u435-ic{position:relative;flex:none;width:22px;height:22px}
.u435-ic>span{position:absolute;inset:0;border-radius:50%;display:grid;place-items:center;transition:opacity .25s var(--ux-ease),transform .45s cubic-bezier(.34,1.6,.5,1)}
.u435-ic .ok{background:var(--ux-mint);color:var(--ux-surface)}
.u435-ic .bk{background:var(--ux-surface-3);color:var(--ux-ink-2);opacity:0;transform:scale(.4) rotate(-90deg)}
.u435-ic svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
.u435-ic .ok path{stroke-dasharray:18;stroke-dashoffset:18;animation:u435-draw .4s var(--ux-ease) .22s forwards}
.u435-t.is-in .u435-ic .ok{animation:u435-pop .5s cubic-bezier(.34,1.7,.5,1) .08s both}
@keyframes u435-draw{to{stroke-dashoffset:0}}
@keyframes u435-pop{from{transform:scale(.3)}}
.u435-t.is-undo .u435-ic .ok{opacity:0;transform:scale(.4) rotate(90deg)}
.u435-t.is-undo .u435-ic .bk{opacity:1;transform:none}
.u435-tx{flex:1;min-width:0;display:grid}
.u435-tx b{grid-area:1/1;font-size:13.5px;font-weight:600;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:opacity .25s var(--ux-ease),transform .35s var(--ux-ease),filter .25s var(--ux-ease)}
.u435-tx b+b{opacity:0;transform:translateY(7px);filter:blur(3px)}
.u435-t.is-undo .u435-tx b:first-child{opacity:0;transform:translateY(-7px);filter:blur(3px)}
.u435-t.is-undo .u435-tx b+b{opacity:1;transform:none;filter:none}
.u435-un{flex:none;height:28px;padding:0 10px;border:0;border-radius:8px;background:var(--ux-surface-2);background:light-dark(var(--ux-surface-2),var(--ux-surface-3));font-size:12.5px;font-weight:650;color:var(--ux-ink);transition:opacity .2s var(--ux-ease),transform .3s var(--ux-ease),background-color .15s}
.u435-un:hover{background:var(--ux-surface-3)}
.u435-t.is-undo .u435-un{opacity:0;transform:scale(.9);pointer-events:none}
.u435-x{flex:none;width:26px;height:26px;padding:0;border:0;border-radius:8px;display:grid;place-items:center;background:none;color:var(--ux-ink-3);transition:background-color .15s,color .15s}
.u435-x:hover{background:var(--ux-surface-2);color:var(--ux-ink)}
.u435-x svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}
.u435 .u435-un:focus-visible,.u435 .u435-x:focus-visible{outline:2px solid var(--ux-accent);outline-offset:1px}
.u435-pb{position:absolute;left:16px;right:16px;bottom:0;height:2px;border-radius:2px;overflow:hidden}
.u435-pb i{display:block;height:100%;border-radius:inherit;background:var(--ux-mint);opacity:.75;transform-origin:0 50%;animation:u435-pb linear forwards}
.u435-t.is-undo .u435-pb i{background:var(--ux-ink-3)}
@keyframes u435-pb{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.u435-rg.is-paused .u435-pb i{animation-play-state:paused}
.u435-live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.u435-pb{display:none}}
</style>
<div class="ux u435">
  <button type="button" class="u435-tr">Save</button>
  <section class="u435-rg" aria-label="Notifications"></section>
</div>
<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var tr = root.querySelector('.u435-tr'), rg = root.querySelector('.u435-rg');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = { saved: 'Changes saved', undone: 'Undone', undo: 'Undo', close: 'Dismiss' };
  var H = 56, GAP = 8, LIFE = 4500, MAX = 3;
  var toasts = [], open = false, paused = false;

  function layout() {
    var live = toasts.filter(function (t) { return !t.gone; }), n = live.length;
    live.forEach(function (t, k) {
      var i = n - 1 - k;
      var y = open ? -i * (H + GAP) : -i * 11, s = open ? 1 : 1 - i * 0.055;
      t.el.style.setProperty('--y', y + 'px');
      t.el.style.setProperty('--s', s.toFixed(3));
      t.el.style.setProperty('--o', i < MAX ? 1 : 0);
      t.el.style.zIndex = String(20 - i);
      t.el.classList.toggle('is-back', !open && i > 0);
    });
    rg.style.height = (open && n > 1 ? n * H + (n - 1) * GAP : H + 20) + 'px';
  }
  function timer(t) {
    clearTimeout(t.tm);
    t.t0 = Date.now();
    if (!paused) t.tm = setTimeout(function () { if (root.isConnected) dismiss(t); }, t.left);
  }
  function bar(t, ms) {
    var pb = t.el.querySelector('.u435-pb');
    pb.innerHTML = '<i style="animation-duration:' + ms + 'ms"></i>';
    t.left = ms;
    timer(t);
  }
  function make(animate) {
    var el = document.createElement('div');
    el.className = 'u435-t';
    el.setAttribute('role', 'status');
    el.innerHTML = '<span class="u435-ic" aria-hidden="true"><span class="ok"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9"/></svg></span><span class="bk"><svg viewBox="0 0 24 24"><path d="M9 14 4.5 9.5 9 5"/><path d="M4.5 9.5h9a5.5 5.5 0 0 1 0 11H11"/></svg></span></span>' +
      '<span class="u435-tx"><b></b><b aria-hidden="true"></b></span><button type="button" class="u435-un"></button><button type="button" class="u435-x"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><span class="u435-pb" aria-hidden="true"></span>';
    var bs = el.querySelectorAll('.u435-tx b');
    bs[0].textContent = T.saved; bs[1].textContent = T.undone;
    el.querySelector('.u435-un').textContent = T.undo;
    el.querySelector('.u435-x').setAttribute('aria-label', T.close);
    var t = { el: el };
    el.querySelector('.u435-x').addEventListener('click', function () { dismiss(t); });
    el.querySelector('.u435-un').addEventListener('click', function () {
      if (t.undone) return;
      t.undone = true;
      el.classList.add('is-undo');
      bs[0].setAttribute('aria-hidden', 'true'); bs[1].removeAttribute('aria-hidden');
      el.querySelector('.u435-x').focus({ preventScroll: true });
      bar(t, 2000);
    });
    swipe(t);
    toasts.push(t);
    if (animate && !rm) {
      el.classList.add('is-in');
      el.style.setProperty('--y', '84px'); el.style.setProperty('--s', '.9'); el.style.setProperty('--o', '0');
      el.style.transition = 'none';
      rg.appendChild(el);
      void el.offsetWidth;
      el.style.transition = '';
    } else rg.appendChild(el);
    bar(t, LIFE);
    var live = toasts.filter(function (x) { return !x.gone; });
    if (live.length > MAX) dismiss(live[0], 0, true);
    layout();
    return t;
  }
  function dismiss(t, dir, quiet) {
    if (t.gone) return;
    t.gone = true;
    clearTimeout(t.tm);
    var el = t.el;
    if (el.contains(document.activeElement)) { var other = toasts.filter(function (x) { return !x.gone; }).pop(); (other ? other.el.querySelector('.u435-x') : tr).focus({ preventScroll: true }); }
    el.style.pointerEvents = 'none';
    var done = function () { el.remove(); var i = toasts.indexOf(t); if (i >= 0) toasts.splice(i, 1); };
    layout();
    if (rm || !el.animate) { done(); return; }
    var y = el.style.getPropertyValue('--y') || '0px', s = el.style.getPropertyValue('--s') || '1';
    if (dir) {
      var v = Math.max(1.2, Math.abs(t.v || 0)), dist = 380, dur = Math.max(160, Math.min(320, dist / v));
      el.classList.add('is-drag');
      el.animate([{ transform: 'translate3d(' + (t.dx || 0) + 'px,' + y + ',0) scale(' + s + ')', opacity: 1 }, { transform: 'translate3d(' + dir * dist + 'px,' + y + ',0) scale(' + s + ') rotate(' + dir * 6 + 'deg)', opacity: 0 }], { duration: dur, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).onfinish = done;
    } else {
      el.animate([{ opacity: quiet ? 0 : 1 }, { transform: 'translate3d(0,calc(' + y + ' + 14px),0) scale(' + (s * 0.94) + ')', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }).onfinish = done;
    }
  }
  function swipe(t) {
    var el = t.el, on = false, x0 = 0, last = [];
    el.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target.closest('button') || t.gone) return;
      on = true; x0 = e.clientX; t.dx = 0; t.v = 0; last = [[e.clientX, e.timeStamp]];
      el.classList.add('is-drag');
      try { el.setPointerCapture(e.pointerId); } catch (er) {  }
    });
    el.addEventListener('pointermove', function (e) {
      if (!on) return;
      var k = root.getBoundingClientRect().width / root.offsetWidth || 1;
      t.dx = (e.clientX - x0) / k;
      last.push([e.clientX, e.timeStamp]);
      if (last.length > 5) last.shift();
      el.style.setProperty('--x', t.dx.toFixed(1) + 'px');
      el.style.opacity = String(Math.max(0.35, 1 - Math.abs(t.dx) / 320));
    });
    var end = function () {
      if (!on) return;
      on = false;
      var a = last[0], b = last[last.length - 1], k = root.getBoundingClientRect().width / root.offsetWidth || 1;
      t.v = b && a && b[1] > a[1] ? (b[0] - a[0]) / k / (b[1] - a[1]) : 0;
      el.style.opacity = '';
      if (Math.abs(t.dx) > 80 || Math.abs(t.v) > 0.6) { dismiss(t, (Math.abs(t.v) > 0.6 ? t.v : t.dx) > 0 ? 1 : -1); return; }
      el.classList.remove('is-drag');
      el.style.setProperty('--x', '0px');
      t.dx = 0;
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
  function setOpen(v) {
    if (open === v) return;
    open = v;
    paused = v;
    rg.classList.toggle('is-paused', v);
    toasts.forEach(function (t) {
      if (t.gone) return;
      if (v) { clearTimeout(t.tm); t.left = Math.max(500, t.left - (Date.now() - t.t0)); } else timer(t);
    });
    layout();
  }
  var leaveT = 0;
  rg.addEventListener('pointerenter', function () { clearTimeout(leaveT); setOpen(true); });
  rg.addEventListener('pointerleave', function () { clearTimeout(leaveT); leaveT = setTimeout(function () { if (!rg.contains(document.activeElement)) setOpen(false); }, 120); });
  rg.addEventListener('focusin', function () { setOpen(true); });
  rg.addEventListener('focusout', function (e) { if (!rg.contains(e.relatedTarget)) setOpen(false); });
  rg.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var el = e.target.closest('.u435-t'), t = toasts.filter(function (x) { return x.el === el; })[0];
    if (t && !t.gone) { e.preventDefault(); e.stopPropagation(); dismiss(t); }
  });
  tr.addEventListener('click', function () { make(true); });
  make(false);
})();
<\/script>
`,"021":`<!-- Lucian UX/UI Prompt #021 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#021 -->
<!--
Element: Day–night sky switch
ID: 021 · Category: Toggles & Pickers · Tags: toggle, switch, day-night, theme, sky
What it does: The sun knob rolls across and turns into a cratered moon. The sky deepens to night, the clouds sink away and the stars start to twinkle.
How to use it: Press the switch to flip between day and night
Footprint: fixed size, square
Needs: tokens.css (the --ux-* theme tokens and the .ux base). Map the tokens to the project's theme variables.
Live demo: https://lucianlabs.dev/uxui-prompt/#021
-->
<style>
.u021{position:relative;width:300px;height:210px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px}
.u021-sw{position:relative;width:224px;height:94px;border:0;padding:0;border-radius:999px;overflow:hidden;isolation:isolate;
  background:linear-gradient(180deg,#5DB7FF,#9ED8FF);box-shadow:inset 0 4px 10px rgba(0,30,80,.28),inset 0 -2px 4px rgba(255,255,255,.4),0 18px 34px -18px rgba(40,110,200,.7);transition:box-shadow .8s var(--ux-ease)}
.u021-sw::before{content:"";position:absolute;inset:0;z-index:0;background:linear-gradient(180deg,#141A3A,#232C5C);opacity:0;transition:opacity .8s var(--ux-ease)}
.u021-sw:focus-visible{outline:2px solid var(--ux-accent);outline-offset:5px}
.u021.is-night .u021-sw::before{opacity:1}
.u021.is-night .u021-sw{box-shadow:inset 0 4px 10px rgba(0,0,0,.5),inset 0 -2px 4px rgba(255,255,255,.08),0 18px 34px -18px rgba(20,24,70,.9)}

.u021-halo{position:absolute;z-index:1;left:47px;top:47px;width:0;height:0;transition:transform .9s var(--ux-spring)}
.u021-halo i{position:absolute;border-radius:50%;background:rgba(255,255,255,.12)}
.u021-halo i:nth-child(1){width:130px;height:130px;margin:-65px}
.u021-halo i:nth-child(2){width:176px;height:176px;margin:-88px}
.u021-halo i:nth-child(3){width:222px;height:222px;margin:-111px}
.u021.is-night .u021-halo{transform:translateX(130px)}
.u021-knob{position:absolute;z-index:3;left:8px;top:8px;width:78px;height:78px;border-radius:50%;overflow:hidden;
  background:radial-gradient(circle at 35% 30%,#FFF1A8,#FFD23F 45%,#F8A91E);box-shadow:0 6px 14px -4px rgba(140,80,0,.5),inset -4px -6px 10px rgba(200,110,0,.35),inset 4px 4px 8px rgba(255,255,255,.5);
  transition:transform .9s var(--ux-spring)}
.u021-moon{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F4F6FB,#C9CFDD 60%,#A9B0C2);opacity:0;transform:translateX(100%);transition:transform .8s var(--ux-ease),opacity .4s var(--ux-ease)}
.u021-moon i{position:absolute;border-radius:50%;background:#A3AABC;box-shadow:inset 1px 2px 2px rgba(0,0,0,.18)}
.u021-moon i:nth-child(1){left:20px;top:16px;width:20px;height:20px}
.u021-moon i:nth-child(2){left:46px;top:40px;width:14px;height:14px}
.u021-moon i:nth-child(3){left:24px;top:48px;width:9px;height:9px}
.u021.is-night .u021-knob{transform:translateX(130px) rotate(200deg)}
.u021.is-night .u021-moon{opacity:1;transform:none}
.u021-clouds{position:absolute;z-index:2;inset:0;transition:transform .8s var(--ux-ease),opacity .6s var(--ux-ease)}
.u021-clouds i{position:absolute;border-radius:999px;background:#fff}
.u021-clouds i:nth-child(1){right:-10px;bottom:-18px;width:120px;height:56px;box-shadow:-46px 8px 0 -6px #fff,-80px 18px 0 -10px #fff}
.u021-clouds i:nth-child(2){right:20px;bottom:-30px;width:96px;height:52px;background:#E3F1FF;box-shadow:-44px 6px 0 -8px #E3F1FF;z-index:-1}
.u021.is-night .u021-clouds{transform:translateY(80px);opacity:0}
.u021-stars{position:absolute;z-index:1;inset:0;opacity:0;transform:translateY(-30px);transition:transform .8s var(--ux-ease),opacity .6s var(--ux-ease)}
.u021-stars i{position:absolute;width:4px;height:4px;border-radius:50%;background:#fff;box-shadow:0 0 6px #fff;animation:u021-tw 2.4s ease-in-out infinite}
.u021.is-night .u021-stars{opacity:1;transform:none}
@keyframes u021-tw{50%{opacity:.3;transform:scale(.6)}}
.u021-lab{margin:0;position:relative;width:200px;height:24px;overflow:hidden;text-align:center;font-size:16px;font-weight:720;letter-spacing:-.02em}
.u021-lab span{position:absolute;left:0;right:0;top:0;line-height:24px;transition:transform .55s var(--ux-spring),opacity .3s var(--ux-ease)}
.u021-lab small{font-weight:550;color:var(--ux-ink-3);margin-left:6px}
.u021-lab span+span{transform:translateY(100%);opacity:0}
.u021.is-night .u021-lab span:first-child{transform:translateY(-100%);opacity:0}
.u021.is-night .u021-lab span+span{transform:none;opacity:1}
</style>
<div class="ux u021">
  <button class="u021-sw" type="button" role="switch" aria-checked="false" aria-label="Night sky mode">
    <span class="u021-halo" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="u021-stars" aria-hidden="true">
      <i style="left:30px;top:20px"></i><i style="left:58px;top:56px;animation-delay:-.6s;width:3px;height:3px"></i><i style="left:86px;top:26px;animation-delay:-1.2s"></i><i style="left:44px;top:72px;animation-delay:-1.8s;width:3px;height:3px"></i><i style="left:110px;top:60px;animation-delay:-.9s;width:2px;height:2px"></i><i style="left:20px;top:46px;animation-delay:-1.5s;width:2px;height:2px"></i>
    </span>
    <span class="u021-clouds" aria-hidden="true"><i></i><i></i></span>
    <span class="u021-knob" aria-hidden="true"><span class="u021-moon"><i></i><i></i><i></i></span></span>
  </button>
  <p class="u021-lab" aria-hidden="true"><span>Clear day<small>2:30 PM</small></span><span>Quiet night<small>9:30 PM</small></span></p>
</div>
<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var sw = root.querySelector('.u021-sw');
  sw.addEventListener('click', function () {
    var night = !root.classList.contains('is-night');
    root.classList.toggle('is-night', night);
    sw.setAttribute('aria-checked', String(night));
  });
})();
<\/script>
`,"039":`<!-- Lucian UX/UI Prompt #039 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#039 -->
<!--
Element: Sliding pill tabs
ID: 039 · Category: Menus & Tabs · Tags: tabs, segmented, pill, slide, stagger
What it does: Press a tab and the black pill stretches and glides over to it, while the list below slides in row by row from the direction you moved.
How to use it: Press the tabs back and forth. With a keyboard, use the left and right arrow keys
Footprint: fixed size, square
Needs: tokens.css (the --ux-* theme tokens and the .ux base). Map the tokens to the project's theme variables.
Live demo: https://lucianlabs.dev/uxui-prompt/#039
-->
<style>
.u039{position:relative;width:340px;height:380px}
.u039-tabs{position:relative;display:flex;padding:5px;border-radius:999px;background:var(--ux-surface);box-shadow:0 0 0 1px var(--ux-line)}
.u039-pill{position:absolute;left:0;top:5px;bottom:5px;width:var(--w,80px);border-radius:999px;background:var(--ux-ink);transform:translateX(var(--x,5px));box-shadow:0 8px 16px -10px var(--ux-shadow-strong);transition:transform .5s var(--ux-spring),width .5s var(--ux-spring)}
.u039-tab{position:relative;flex:1;height:42px;border:0;padding:0;border-radius:999px;background:none;font-size:14px;font-weight:680;color:var(--ux-ink-2);white-space:nowrap;transition:color .35s var(--ux-ease)}
.u039-tab[aria-selected="true"]{color:var(--ux-page)}
.u039-tab:focus-visible{outline:2px solid var(--ux-accent);outline-offset:2px}
.u039-panel{position:relative;height:312px;margin-top:14px;overflow:hidden;border-radius:22px}
.u039-list{position:absolute;inset:0;margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}
.u039-row{display:flex;align-items:center;gap:12px;padding:10px;border-radius:18px;background:var(--ux-surface);box-shadow:0 0 0 1px var(--ux-line);transition:transform .55s var(--ux-spring),opacity .35s var(--ux-ease)}
.u039-art{position:relative;width:52px;height:52px;flex:none;border-radius:14px;background:var(--g);overflow:hidden}
.u039-art::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.45),transparent 55%)}
.u039-row b{display:block;font-size:15px;font-weight:700;letter-spacing:-.02em}
.u039-row small{display:block;margin-top:3px;font-size:12.5px;color:var(--ux-ink-3)}
.u039-row em{margin-left:auto;font-style:normal;font-size:12.5px;font-weight:650;color:var(--ux-ink-3);font-variant-numeric:tabular-nums}
.u039-badge{margin-left:6px;padding:2px 6px;border-radius:6px;font-size:10.5px;font-weight:800;background:var(--ux-accent-soft);color:var(--ux-accent);vertical-align:2px}
</style>
<div class="ux u039">
  <div class="u039-tabs" role="tablist" aria-label="Library">
    <span class="u039-pill" aria-hidden="true"></span>
    <button class="u039-tab" type="button" role="tab" aria-selected="true">All</button>
    <button class="u039-tab" type="button" role="tab" aria-selected="false">Music</button>
    <button class="u039-tab" type="button" role="tab" aria-selected="false">Podcasts</button>
    <button class="u039-tab" type="button" role="tab" aria-selected="false">Audiobooks</button>
  </div>
  <div class="u039-panel" role="tabpanel"></div>
</div>
<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var tabs = Array.prototype.slice.call(root.querySelectorAll('.u039-tab'));
  var pill = root.querySelector('.u039-pill');
  var panel = root.querySelector('.u039-panel');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DATA = [
    [['Midnight Drive', 'Lumen · Album', '3:40', 'linear-gradient(140deg,#8B6CFF,#FF6B8B)'], ['Design Talk #42', 'Motion Lab · Podcast', '48m', 'linear-gradient(140deg,#22C3A6,#3D8BFF)'], ['Walking Slowly', 'Audiobook · Chapter 2', '1h 12m', 'linear-gradient(140deg,#FFB547,#FF7A45)'], ['Neon Garden', 'Kiri · Single', '2:58', 'linear-gradient(140deg,#3D8BFF,#B04FD0)']],
    [['Midnight Drive', 'Lumen · Album', '3:40', 'linear-gradient(140deg,#8B6CFF,#FF6B8B)'], ['Neon Garden', 'Kiri · Single', '2:58', 'linear-gradient(140deg,#3D8BFF,#B04FD0)'], ['Paper Moon', 'Haru · EP', '4:12', 'linear-gradient(140deg,#FF8A65,#FFC24B)'], ['Blue Hour', 'Sola · Album', '3:05', 'linear-gradient(140deg,#0EA5E9,#22C3A6)']],
    [['Design Talk #42', 'Motion Lab · New episode', '48m', 'linear-gradient(140deg,#22C3A6,#3D8BFF)'], ['People at Work', 'Studio F · Ep. 18', '36m', 'linear-gradient(140deg,#FF7A93,#8B6CFF)'], ['Code Review Radio', 'Devcast · Ep. 7', '52m', 'linear-gradient(140deg,#5B8CFF,#22C3A6)'], ['Morning Briefing', 'Daily · Today', '12m', 'linear-gradient(140deg,#FFB547,#E5484D)']],
    [['Walking Slowly', 'Audiobook · On chapter 2', '1h 12m', 'linear-gradient(140deg,#FFB547,#FF7A45)'], ['Small Habits', 'Audiobook · Not started', '6h', 'linear-gradient(140deg,#8B6CFF,#3D8BFF)'], ['Ocean Hours', 'Audiobook · Finished', '4h 30m', 'linear-gradient(140deg,#0EA5E9,#5B8CFF)'], ['Night Library', 'Audiobook · New', '8h', 'linear-gradient(140deg,#B04FD0,#FF6B8B)']]
  ];
  var cur = 0, list = null;
  function movePill(animate) {
    var t = tabs[cur];
    if (!animate) pill.style.transition = 'none';
    pill.style.setProperty('--x', t.offsetLeft + 'px');
    pill.style.setProperty('--w', t.offsetWidth + 'px');
    if (!animate) { void pill.offsetWidth; pill.style.transition = ''; }
  }
  function make(i) {
    var ul = document.createElement('ul');
    ul.className = 'u039-list';
    ul.innerHTML = DATA[i].map(function (r, k) {
      return '<li class="u039-row" style="transition-delay:' + (k * 45) + 'ms"><span class="u039-art" style="--g:' + r[3] + '" aria-hidden="true"></span><span><b>' + r[0] + (i === 0 && k === 0 ? '<span class="u039-badge">Playing</span>' : '') + '</b><small>' + r[1] + '</small></span><em>' + r[2] + '</em></li>';
    }).join('');
    return ul;
  }
  function select(i, focus) {
    if (i === cur && list) return;
    var dir = i > cur ? 1 : -1;
    cur = i;
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    if (focus) tabs[i].focus();
    movePill(true);
    var next = make(i), old = list;
    list = next;
    if (!old || rm) { if (old) old.remove(); panel.appendChild(next); return; }
    Array.prototype.forEach.call(next.children, function (r) { r.style.transform = 'translateX(' + (dir * 70) + '%)'; r.style.opacity = '0'; });
    panel.appendChild(next);
    void next.offsetWidth;
    Array.prototype.forEach.call(next.children, function (r) { r.style.transform = ''; r.style.opacity = ''; });
    Array.prototype.forEach.call(old.children, function (r) { r.style.transform = 'translateX(' + (-dir * 60) + '%)'; r.style.opacity = '0'; });
    setTimeout(function () { old.remove(); }, 700);
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); select((i + d + tabs.length) % tabs.length, true); }
    });
  });
  var uid = 'u039-' + Math.random().toString(36).slice(2, 7);
  panel.id = uid;
  tabs.forEach(function (t) { t.setAttribute('aria-controls', uid); });
  list = make(0);
  panel.appendChild(list);
  tabs.forEach(function (t, k) { t.tabIndex = k === 0 ? 0 : -1; });
  movePill(false);
})();
<\/script>
`},Vt=t=>jt[t];function M(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function mt(t){const e=Vt(t),n=(e.match(/<!-- Lucian UX\/UI Prompt[^>]*-->/)||[""])[0],i=(e.match(/<style>([\s\S]*?)<\/style>/)||[,""])[1],a=(e.match(/<\/style>\s*([\s\S]*?)\s*<script>/)||[,""])[1],s=(e.match(/<script>([\s\S]*?)<\/script>/)||[,""])[1];return{license:n,css:i,html:a,js:s}}const zt=`
/* Lucian --ux-* tokens mapped onto the project's theme variables */
:root{
  --ux-page:var(--bg); --ux-surface:var(--card); --ux-surface-2:var(--sub);
  --ux-surface-3:color-mix(in srgb,var(--sub) 82%,var(--text));
  --ux-ink:var(--text); --ux-ink-2:color-mix(in srgb,var(--text) 68%,transparent);
  --ux-ink-3:color-mix(in srgb,var(--text) 45%,transparent);
  --ux-line:var(--line); --ux-line-2:color-mix(in srgb,var(--text) 18%,transparent);
  --ux-accent:var(--accent); --ux-accent-soft:color-mix(in srgb,var(--accent) 14%,transparent);
  --ux-mint:#10b981; --ux-danger:#ef4444;
  --ux-shadow:var(--shadow); --ux-shadow-strong:var(--shadow-strong);
  --ux-ease:cubic-bezier(.2,.8,.2,1); --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{color:var(--ux-ink);-webkit-tap-highlight-color:transparent}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
@media (prefers-reduced-motion:reduce){.ux,.ux *,.ux *::before,.ux *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}
`,Ut=`
:root{
  --bg:#0b1220; --card:#121c31; --sub:#1a2740; --text:#f1f5f9; --line:rgba(148,163,184,.16);
  --shadow:rgba(2,6,23,.35); --shadow-strong:rgba(2,6,23,.6);
  --accent:#38bdf8; --good:#10b981; --bad:#ef4444; --key-size:18px;
  --rad:16px; --rad-l:24px;
  --fs-s:12px; --fs-m:14px; --fs-l:18px; --fs-xl:32px;
}
:root[data-theme="light"]{
  --bg:#eef2f7; --card:#ffffff; --sub:#e8edf4; --text:#0f172a; --line:rgba(15,23,42,.1);
  --shadow:rgba(51,65,85,.14); --shadow-strong:rgba(51,65,85,.28);
}
:root[data-glass="liquid"]{
  --bg:#081226; --card:rgba(255,255,255,.09); --sub:rgba(255,255,255,.13); --text:#f8fafc; --line:rgba(255,255,255,.22);
}
:root[data-glass="liquid"] body{
  background:
    radial-gradient(620px 360px at 14% 8%, color-mix(in srgb,var(--accent) 28%,transparent), transparent 65%),
    radial-gradient(520px 340px at 88% 82%, rgba(139,92,246,.24), transparent 65%),
    linear-gradient(155deg,#071022 0%,#0d1b36 52%,#091428 100%);
  background-attachment:fixed;
}
:root[data-glass="liquid"][data-theme="light"]{
  --bg:#e6eef9; --card:rgba(255,255,255,.58); --sub:rgba(255,255,255,.68); --text:#0f172a; --line:rgba(255,255,255,.78);
}
:root[data-glass="liquid"][data-theme="light"] body{
  background:
    radial-gradient(620px 360px at 14% 8%, color-mix(in srgb,var(--accent) 24%,transparent), transparent 65%),
    radial-gradient(520px 340px at 88% 82%, rgba(56,189,248,.22), transparent 65%),
    linear-gradient(155deg,#e2ecf8 0%,#f2f6fc 55%,#e5eefb 100%);
}
:root[data-glass="liquid"] .card,
:root[data-glass="liquid"] .kpi,
:root[data-glass="liquid"] .item,
:root[data-glass="liquid"] .chip,
:root[data-glass="liquid"] .u039-tabs{
  backdrop-filter:blur(20px) saturate(165%);
  -webkit-backdrop-filter:blur(20px) saturate(165%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 16px 34px -18px rgba(2,6,23,.55);
}
*{box-sizing:border-box}
html,body{margin:0;height:100%}
body{font-family:'Segoe UI',system-ui,-apple-system,Roboto,sans-serif;font-size:var(--fs-m);font-weight:500;
  background:var(--bg);color:var(--text);-webkit-font-smoothing:antialiased;transition:background .4s var(--ux-ease),color .4s var(--ux-ease)}
.mono{font-family:Consolas,'JetBrains Mono',monospace;font-variant-numeric:tabular-nums}
.app{max-width:560px;min-height:100%;margin:0 auto;display:flex;flex-direction:column;padding:16px 16px 0}
.hdr{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}
.hdr-id{display:flex;align-items:center;gap:12px;min-width:0}
.app-ico{width:48px;height:48px;flex:none;border-radius:var(--rad);object-fit:cover;box-shadow:0 0 0 1px var(--line),0 10px 20px -12px var(--shadow-strong)}
.hdr h1{margin:0;font-size:var(--fs-l);font-weight:700;letter-spacing:-.01em;line-height:1.25}
.hdr small{display:block;font-size:var(--fs-s);color:color-mix(in srgb,var(--text) 62%,transparent);margin-top:4px}
.badge{font-size:var(--fs-s);font-weight:700;padding:4px 12px;border-radius:999px;color:var(--accent);
  background:color-mix(in srgb,var(--accent) 12%,transparent);border:1px solid color-mix(in srgb,var(--accent) 28%,transparent);white-space:nowrap}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
.chip{font-size:var(--fs-s);padding:4px 12px;border-radius:999px;background:var(--sub);border:1px solid var(--line)}
main{flex:1;min-height:0}
.pane{display:none;animation:paneIn .45s var(--ux-ease)}
.pane.on{display:block}
@keyframes paneIn{from{opacity:0;transform:translateX(calc(var(--dir,1)*24px))}to{opacity:1;transform:none}}
.card{background:var(--card);border-radius:var(--rad-l);padding:16px;margin-bottom:16px;
  box-shadow:0 0 0 1px var(--line),0 16px 32px -20px var(--shadow-strong),0 2px 8px -4px var(--shadow)}
.sec{font-size:var(--fs-s);font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:color-mix(in srgb,var(--text) 55%,transparent);margin:0 0 12px}
.btn{min-height:44px;min-width:44px;padding:0 16px;border:0;border-radius:var(--rad);font:inherit;font-weight:700;color:var(--text);
  background:var(--sub);box-shadow:inset 0 1px 0 rgba(255,255,255,.06);cursor:pointer;transition:transform .15s var(--ux-ease),background .2s,box-shadow .2s}
.btn:active{transform:scale(.95)}
.btn.primary{background:var(--accent);color:#041320;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 12px 24px -12px var(--accent)}
.btn.good{background:var(--good);color:#04130d;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 12px 24px -12px var(--good)}
.btn.bad{background:var(--bad);color:#fff}
.btn.soft{background:color-mix(in srgb,var(--accent) 12%,transparent);color:var(--accent);box-shadow:0 0 0 1px color-mix(in srgb,var(--accent) 22%,transparent)}
.field{width:100%;min-height:48px;padding:0 16px;border:0;border-radius:var(--rad);background:var(--sub);color:var(--text);font:inherit;box-shadow:0 0 0 1px var(--line)}
.field:focus{outline:2px solid var(--accent);outline-offset:1px}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.row>.field{flex:1;min-width:120px}
.empty{text-align:center;padding:32px 16px;color:color-mix(in srgb,var(--text) 62%,transparent)}
.empty b{display:block;color:var(--text);font-size:var(--fs-l);font-weight:700;margin:8px 0 4px}
.empty .ico{font-size:32px}
.empty .btn{margin-top:16px}
.item{display:flex;align-items:center;gap:12px;padding:12px;border-radius:var(--rad);background:var(--sub);margin-bottom:8px}
.item .grow{flex:1;min-width:0}
.item b{display:block;font-weight:700}
.item small{display:block;font-size:var(--fs-s);color:color-mix(in srgb,var(--text) 58%,transparent);margin-top:4px}
.avatar{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-weight:700;color:#fff;
  background:var(--c,var(--accent));box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}

/* Calculator */
.calc-top{display:grid;gap:16px}
@media (min-width:720px){.calc-top{grid-template-columns:1.1fr .9fr;align-items:start}}
.screen{background:var(--sub);border-radius:var(--rad-l);padding:16px 24px;text-align:right;box-shadow:inset 0 2px 8px -4px var(--shadow-strong);margin-bottom:16px;min-height:112px;
  display:flex;flex-direction:column;justify-content:flex-end}
.screen .expr{font-size:var(--fs-s);color:color-mix(in srgb,var(--text) 55%,transparent);min-height:16px}
.screen .val{font-size:var(--fs-xl);font-weight:700;line-height:1.2;word-break:break-all;margin-top:4px;transition:color .2s}
.screen .val.pop{animation:pop .45s cubic-bezier(.34,1.7,.5,1)}
.screen .val.err{color:var(--bad)}
@keyframes pop{from{transform:scale(.88)}to{transform:none}}
.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.k{height:56px;border:0;border-radius:var(--rad);font:inherit;font-size:var(--key-size);font-weight:700;color:var(--text);background:var(--sub);cursor:pointer;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 6px 12px -8px var(--shadow-strong);transition:transform .12s var(--ux-ease),filter .2s}
.k:active{transform:scale(.93)}
.k.fn{background:color-mix(in srgb,var(--text) 14%,var(--sub))}
.k.op{background:color-mix(in srgb,var(--accent) 16%,var(--sub));color:var(--accent)}
.k.eq{background:var(--accent);color:#041320;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 12px 24px -12px var(--accent)}
.k.call{background:var(--good);color:#04130d}

/* Dialer */
.num{background:var(--sub);border-radius:var(--rad-l);padding:16px 24px;min-height:80px;display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}
.num .n{font-size:var(--fs-xl);font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.num .who{font-size:var(--fs-s);color:var(--accent);min-height:16px}
.pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px}
.callbar{display:grid;grid-template-columns:1fr 2fr 1fr;gap:8px;align-items:center}
.callbar .go{height:64px;font-size:var(--fs-l)}
.call-ov{position:fixed;inset:0;z-index:50;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;
  background:radial-gradient(120% 90% at 50% 20%,color-mix(in srgb,var(--accent) 22%,var(--bg)),var(--bg));padding:32px}
.call-ov.on{display:flex;animation:paneIn .4s var(--ux-ease)}
.rings{position:relative;width:112px;height:112px;display:grid;place-items:center}
.rings i{position:absolute;inset:0;border-radius:50%;border:2px solid var(--accent);opacity:0;animation:ring 2.2s var(--ux-ease) infinite}
.rings i:nth-child(2){animation-delay:.7s}.rings i:nth-child(3){animation-delay:1.4s}
.rings .avatar{width:88px;height:88px;font-size:32px;position:relative}
@keyframes ring{0%{transform:scale(.8);opacity:.7}100%{transform:scale(1.5);opacity:0}}
.call-ov .st{font-size:var(--fs-m);color:color-mix(in srgb,var(--text) 65%,transparent)}
.call-ov .tm{font-size:var(--fs-xl);font-weight:700}
.call-acts{display:flex;gap:16px;align-items:center;margin-top:8px}
.call-acts .btn{width:64px;height:64px;border-radius:50%;padding:0;font-size:var(--fs-l)}
.call-acts .btn.on{background:var(--accent);color:#041320}
.sum{margin-top:8px;padding:16px;border-radius:var(--rad-l);background:var(--card);box-shadow:0 0 0 1px var(--line);display:none}
.sum.on{display:block;animation:pop .5s cubic-bezier(.34,1.7,.5,1)}

/* Customise */
.swatches{display:flex;gap:12px;flex-wrap:wrap}
.sw{width:44px;height:44px;border-radius:50%;border:0;padding:0;background:var(--c);box-shadow:inset 0 1px 0 rgba(255,255,255,.4);cursor:pointer;transition:transform .2s var(--ux-spring)}
.sw[aria-pressed="true"]{box-shadow:0 0 0 3px var(--card),0 0 0 5px var(--c)}
.sw:active{transform:scale(.9)}
.range{width:100%;accent-color:var(--accent);height:44px}
.preview-key{display:inline-grid;place-items:center;width:56px;height:56px;border-radius:var(--rad);background:var(--accent);color:#041320;font-weight:700;font-size:var(--key-size)}
.sky{display:flex;justify-content:center;zoom:.82;margin:-12px 0}

/* KPI / generic */
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px}
.kpi{background:var(--sub);border-radius:var(--rad);padding:12px}
.kpi span{display:block;font-size:var(--fs-s);color:color-mix(in srgb,var(--text) 58%,transparent)}
.kpi b{font-size:var(--fs-l);color:var(--accent)}
.skeleton{height:16px;border-radius:8px;background:linear-gradient(90deg,var(--sub),color-mix(in srgb,var(--sub) 70%,var(--text)),var(--sub));background-size:200% 100%;animation:sk 1.2s linear infinite;margin-bottom:8px}
@keyframes sk{to{background-position:-200% 0}}

/* Dock: primary navigation lives in the thumb zone (bottom) */
.dock{position:sticky;bottom:0;z-index:10;margin:0 -16px;padding:12px 16px 16px;
  background:linear-gradient(to top,var(--bg) 72%,transparent)}
.dock .ux.u039{width:100%;height:auto}
.dock .u039-tabs{box-shadow:0 0 0 1px var(--ux-line),0 12px 28px -16px var(--shadow-strong)}
.dock .u039-tab{height:44px;font-size:13px;padding:0 4px}
.dock .u039-tab span{display:block}
.dock .u039-tab .ti{font-style:normal}
@media (max-width:420px){.dock .u039-tab{font-size:12px;padding:0 2px}.dock .u039-tab .ti{display:none}}
.toasts{position:fixed;left:0;right:0;bottom:88px;height:96px;z-index:60;pointer-events:none;display:flex;justify-content:center}
.toasts .u435{position:relative;width:min(380px,calc(100% - 32px));height:96px;pointer-events:none}
.toasts .u435 *{pointer-events:auto}
`;function Wt(t){return t.map((e,n)=>`<button class="u039-tab" type="button" role="tab" aria-selected="${n===0}" data-pane="${e.id}"><i class="ti">${e.icon}</i> ${M(e.label)}</button>`).join(`
        `)}const qt=String.raw`
(function () {
  var root = document.getElementById('dock-tabs');
  var tabs = Array.prototype.slice.call(root.querySelectorAll('.u039-tab'));
  var pill = root.querySelector('.u039-pill');
  var panes = {};
  document.querySelectorAll('.pane').forEach(function (p) { panes[p.dataset.pane] = p; });
  var cur = 0;
  function movePill(animate) {
    var t = tabs[cur];
    if (!animate) pill.style.transition = 'none';
    pill.style.setProperty('--x', t.offsetLeft + 'px');
    pill.style.setProperty('--w', t.offsetWidth + 'px');
    if (!animate) { void pill.offsetWidth; pill.style.transition = ''; }
  }
  function select(i, focus) {
    if (i === cur && panes[tabs[i].dataset.pane].classList.contains('on')) return;
    var dir = i >= cur ? 1 : -1;
    cur = i;
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    if (focus) tabs[i].focus();
    movePill(true);
    Object.keys(panes).forEach(function (id) { panes[id].classList.toggle('on', id === tabs[i].dataset.pane); });
    var p = panes[tabs[i].dataset.pane];
    p.style.setProperty('--dir', dir);
    p.style.animation = 'none'; void p.offsetWidth; p.style.animation = '';
    try { localStorage.setItem('mrt_tab', String(i)); } catch (e) {}
    window.dispatchEvent(new CustomEvent('mrt:tab', { detail: tabs[i].dataset.pane }));
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); select((i + d + tabs.length) % tabs.length, true); }
    });
  });
  window.mrtGoTab = function (id) { var i = tabs.findIndex(function (t) { return t.dataset.pane === id; }); if (i >= 0) select(i); };
  var start = 0;
  try { start = Math.min(tabs.length - 1, Number(localStorage.getItem('mrt_tab')) || 0); } catch (e) {}
  cur = start;
  tabs.forEach(function (t, k) { t.tabIndex = k === cur ? 0 : -1; t.setAttribute('aria-selected', String(k === cur)); });
  Object.keys(panes).forEach(function (id) { panes[id].classList.toggle('on', id === tabs[cur].dataset.pane); });
  movePill(false);
  window.addEventListener('resize', function () { movePill(false); });
})();
`;function Kt(){const t=mt("435");let e=t.js.replace("var root = document.currentScript.previousElementSibling;","var root = document.getElementById('toast-root');").replace("var tr = root.querySelector('.u435-tr'), rg = root.querySelector('.u435-rg');","var tr = document.body, rg = root.querySelector('.u435-rg');").replace("var T = { saved: 'Changes saved', undone: 'Undone', undo: 'Undo', close: 'Dismiss' };","var T = { saved: 'Đã lưu', undone: 'Đã hoàn tác', undo: 'Hoàn tác', close: 'Đóng' };").replace("function make(animate) {","function make(animate, msg) {").replace("bs[0].textContent = T.saved; bs[1].textContent = T.undone;","bs[0].textContent = msg || T.saved; bs[1].textContent = T.undone;").replace(`  tr.addEventListener('click', function () { make(true); });
  make(false);`,"  window.mrtToast = function (msg) { make(true, msg); };");return{css:t.css,js:e,license:t.license}}function Jt(){const t=mt("021"),e=t.js.replace("var root = document.currentScript.previousElementSibling;","var root = document.getElementById('sky-root');").replace("    sw.setAttribute('aria-checked', String(night));",`    sw.setAttribute('aria-checked', String(night));
    if (window.mrtSetTheme) window.mrtSetTheme(night ? 'dark' : 'light', true);`),n=t.html.replace('<div class="ux u021">','<div class="ux u021" id="sky-root">').replace('aria-label="Night sky mode"','aria-label="Chế độ ban đêm (chủ đề Tối)"').replace("Clear day<small>2:30 PM</small>","Chủ đề Sáng<small>Ban ngày</small>").replace("Quiet night<small>9:30 PM</small>","Chủ đề Tối<small>Ban đêm</small>");return{css:t.css,html:n,js:e,license:t.license}}function Xt(t){return`
  <section class="pane" data-pane="calc" aria-label="Máy tính">
    <div class="calc-top">
      <div>
        <div class="screen" aria-live="polite">
          <div class="expr mono" id="expr">Sẵn sàng tính toán</div>
          <div class="val mono" id="val">0</div>
        </div>
        <div class="keys" id="keys">
          <button class="k fn" data-k="C" aria-label="Xóa hết">C</button>
          <button class="k fn" data-k="DEL" aria-label="Xóa một ký tự">⌫</button>
          <button class="k fn" data-k="%">%</button>
          <button class="k op" data-k="/" aria-label="Chia">÷</button>
          <button class="k" data-k="7">7</button><button class="k" data-k="8">8</button><button class="k" data-k="9">9</button>
          <button class="k op" data-k="*" aria-label="Nhân">×</button>
          <button class="k" data-k="4">4</button><button class="k" data-k="5">5</button><button class="k" data-k="6">6</button>
          <button class="k op" data-k="-" aria-label="Trừ">−</button>
          <button class="k" data-k="1">1</button><button class="k" data-k="2">2</button><button class="k" data-k="3">3</button>
          <button class="k op" data-k="+" aria-label="Cộng">+</button>
          <button class="k" data-k="0">0</button><button class="k" data-k=".">.</button>
          <button class="k call" data-k="CALL" aria-label="Gọi số đang nhập">📞</button>
          <button class="k eq" data-k="=" aria-label="Bằng">=</button>
        </div>
      </div>
      <div class="card">
        <p class="sec">Gần đây</p>
        <div id="recent-calc"></div>
      </div>
    </div>
  </section>`}function Qt(t){return`
  <section class="pane" data-pane="dial" aria-label="Bàn phím quay số">
    <div class="num">
      <div style="min-width:0">
        <div class="who" id="dial-who"></div>
        <div class="n mono" id="dial-n">0901234567</div>
      </div>
      <button class="btn" id="dial-del" aria-label="Xóa một số">⌫</button>
    </div>
    <div class="pad">${["1","2","3","4","5","6","7","8","9","*","0","#"].map(n=>`<button class="k" data-d="${n}">${n}</button>`).join("")}</div>
    <div class="callbar">
      <button class="btn" id="dial-clear" aria-label="Xóa số">✕ Xóa</button>
      <button class="btn good go" id="dial-go">📞 Gọi ngay</button>
      <button class="btn soft" id="dial-sos" aria-label="Gọi khẩn cấp 115">🚑 115</button>
    </div>
    <div class="card" style="margin-top:16px">
      <p class="sec">Gọi lại nhanh</p>
      <div class="row" id="dial-recent"></div>
    </div>
  </section>`}function Yt(){return`
  <section class="pane" data-pane="contacts" aria-label="Danh bạ">
    <div class="card">
      <input class="field" id="ct-search" type="search" placeholder="Tìm tên hoặc số điện thoại..." aria-label="Tìm liên hệ" />
    </div>
    <div class="card"><p class="sec">Liên hệ</p><div id="ct-list"></div></div>
    <div class="card">
      <p class="sec">Thêm liên hệ mới</p>
      <div class="row" style="margin-bottom:8px">
        <input class="field" id="ct-name" type="text" placeholder="Tên liên hệ" aria-label="Tên liên hệ" />
        <input class="field" id="ct-num" type="tel" placeholder="Số điện thoại" aria-label="Số điện thoại" />
      </div>
      <button class="btn primary" id="ct-add" style="width:100%">+ Lưu vào danh bạ</button>
    </div>
  </section>`}function wt(t){return`
  <section class="pane" data-pane="custom" aria-label="Tùy chỉnh giao diện">
    <div class="card">
      <p class="sec">Chủ đề ngày / đêm</p>
      <div class="sky" id="sky-root-wrap">${t.html}</div>
    </div>
    <div class="card">
      <p class="sec">Màu nhấn</p>
      <div class="swatches" id="swatches">
        ${["#38bdf8","#10b981","#f59e0b","#ef4444","#8b5cf6"].map(e=>`<button class="sw" style="--c:${e}" data-accent="${e}" aria-pressed="false" aria-label="Màu ${e}"></button>`).join("")}
      </div>
    </div>
    <div class="card">
      <p class="sec">Cỡ chữ phím: <span id="ks-val">18</span>px</p>
      <input class="range" id="ks" type="range" min="14" max="26" value="18" aria-label="Cỡ chữ phím" />
      <div class="row" style="margin-top:8px"><span class="preview-key">7</span><span class="preview-key" style="background:var(--sub);color:var(--text)">+</span>
        <button class="btn" id="reset-ui" style="margin-left:auto">↺ Mặc định</button></div>
    </div>
  </section>`}function Zt(){return`
  <section class="pane" data-pane="hist" aria-label="Lịch sử">
    <div class="card"><p class="sec">Phép tính</p><div id="h-calc"></div></div>
    <div class="card"><p class="sec">Nhật ký cuộc gọi</p><div id="h-calls"></div></div>
    <button class="btn" id="h-clear" style="width:100%;margin-bottom:16px">🗑 Xóa toàn bộ lịch sử</button>
  </section>`}const te=`
<div class="call-ov" id="call-ov" role="dialog" aria-modal="true" aria-label="Cuộc gọi">
  <div class="rings" aria-hidden="true"><i></i><i></i><i></i><div class="avatar" id="co-av">📞</div></div>
  <div><div style="font-size:var(--fs-l);font-weight:700" id="co-name">0901234567</div>
  <div class="st" id="co-st">Đang kết nối...</div></div>
  <div class="tm mono" id="co-tm">00:00</div>
  <div class="call-acts">
    <button class="btn" id="co-mute" aria-pressed="false" aria-label="Tắt mic">🎙</button>
    <button class="btn bad" id="co-end" aria-label="Kết thúc cuộc gọi">✕</button>
    <button class="btn" id="co-spk" aria-pressed="false" aria-label="Loa ngoài">🔊</button>
  </div>
  <div class="sum" id="co-sum"><b>Cuộc gọi đã kết thúc</b><div class="st" id="co-sum-t"></div>
    <button class="btn primary" id="co-close" style="margin-top:12px">Xong</button></div>
</div>`;function ee(t){return String.raw`
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var toast = function (m) { if (window.mrtToast) window.mrtToast(m); };
  var COLORS = ['#38bdf8', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
  function colorOf(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return COLORS[h % COLORS.length]; }
  function initial(s) { return (String(s).trim()[0] || '#').toUpperCase(); }
  function fmtTime(sec) { return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
  function stamp() { return new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); }

  var contacts = load('mrt_ct', [
    { n: 'Hỗ trợ Kỹ thuật', p: '0901234567' }, { n: 'Khách hàng VIP', p: '0988777666' },
    { n: 'Cấp cứu', p: '115' }, { n: 'Mẹ', p: '0912345678' }
  ]);
  var calcHist = load('mrt_calc_hist', []);
  var callHist = load('mrt_call_hist', []);

  /* ---------- Calculator ---------- */
  var valEl = $('#val'), exprEl = $('#expr');
  var acc = 0, op = '', fresh = true, err = false;
  function fmt(n) {
    if (!isFinite(n)) return 'Lỗi';
    var s = String(Math.round(n * 1e10) / 1e10);
    return s;
  }
  function setVal(s, pop) {
    valEl.textContent = s; valEl.classList.remove('err');
    var len = s.length; valEl.style.fontSize = len > 14 ? '18px' : len > 9 ? '24px' : '';
    if (pop) { valEl.classList.remove('pop'); void valEl.offsetWidth; valEl.classList.add('pop'); }
  }
  function showError(msg) {
    err = true; valEl.textContent = msg; valEl.classList.add('err'); valEl.style.fontSize = '18px';
    exprEl.textContent = 'Hãy nhấn C để tính lại'; toast('Không thể chia cho 0');
  }
  function press(k) {
    if (err && k !== 'C') return;
    if (k === 'CALL') { $('#dial-n').dataset.v = (valEl.textContent || '').replace(/[^0-9]/g, ''); setDial($('#dial-n').dataset.v); window.mrtGoTab('dial'); return; }
    if (k === 'C') { err = false; setVal('0'); exprEl.textContent = 'Đã xóa'; acc = 0; op = ''; fresh = true; return; }
    if (k === 'DEL') { var t = valEl.textContent; setVal(t.length > 1 ? t.slice(0, -1) : '0'); return; }
    if (k === '%') { setVal(fmt((Number(valEl.textContent) || 0) / 100), true); return; }
    if ('+-*/'.indexOf(k) >= 0) { acc = Number(valEl.textContent) || 0; op = k; fresh = true; exprEl.textContent = fmt(acc) + ' ' + dispOp(k); return; }
    if (k === '=') {
      if (!op) return;
      var rhs = Number(valEl.textContent) || 0, r;
      if (op === '/' && rhs === 0) { showError('Không chia được cho 0'); op = ''; return; }
      r = op === '+' ? acc + rhs : op === '-' ? acc - rhs : op === '*' ? acc * rhs : acc / rhs;
      var line = fmt(acc) + ' ' + dispOp(op) + ' ' + fmt(rhs) + ' = ' + fmt(r);
      exprEl.textContent = line; setVal(fmt(r), true);
      calcHist.unshift({ t: line, r: fmt(r), at: stamp() }); calcHist = calcHist.slice(0, 30); save('mrt_calc_hist', calcHist);
      renderCalcLists(); toast('Đã lưu phép tính vào lịch sử');
      op = ''; fresh = true; return;
    }
    if (fresh) { setVal(k === '.' ? '0.' : k); fresh = false; }
    else if (!(k === '.' && valEl.textContent.indexOf('.') >= 0) && valEl.textContent.length < 16) setVal(valEl.textContent + k);
  }
  function dispOp(o) { return o === '*' ? '×' : o === '/' ? '÷' : o === '-' ? '−' : o; }
  $$('#keys .k').forEach(function (b) { b.addEventListener('click', function () { press(b.dataset.k); }); });
  window.addEventListener('keydown', function (e) {
    if (document.querySelector('.pane[data-pane="calc"]').classList.contains('on') === false) return;
    if (/^[0-9.]$/.test(e.key)) press(e.key);
    else if ('+-*/'.indexOf(e.key) >= 0) press(e.key);
    else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); press('='); }
    else if (e.key === 'Backspace') press('DEL');
    else if (e.key === 'Escape') press('C');
  });

  /* ---------- Dialer + call experience ---------- */
  var dialN = $('#dial-n'), dialWho = $('#dial-who');
  function setDial(v) {
    v = String(v || '').replace(/[^0-9+*#]/g, ''); dialN.dataset.v = v;
    dialN.textContent = v || 'Nhập số...';
    var c = contacts.filter(function (x) { return x.p === v; })[0];
    dialWho.textContent = c ? '👤 ' + c.n : '';
  }
  setDial('0901234567');
  $$('[data-d]').forEach(function (b) { b.addEventListener('click', function () { setDial((dialN.dataset.v || '') + b.dataset.d); }); });
  $('#dial-del').addEventListener('click', function () { setDial((dialN.dataset.v || '').slice(0, -1)); });
  $('#dial-clear').addEventListener('click', function () { setDial(''); });
  $('#dial-sos').addEventListener('click', function () { setDial('115'); startCall('115'); });
  $('#dial-go').addEventListener('click', function () { startCall(dialN.dataset.v); });

  var ov = $('#call-ov'), timer = null, secs = 0, calling = null, link = null;
  function startCall(num) {
    num = String(num || '').replace(/[^0-9+*#]/g, '');
    if (!num) { toast('Nhập số điện thoại trước khi gọi'); return; }
    var c = contacts.filter(function (x) { return x.p === num; })[0];
    calling = { num: num, name: c ? c.n : num };
    $('#co-name').textContent = calling.name;
    var av = $('#co-av'); av.textContent = c ? initial(c.n) : '📞'; av.style.setProperty('--c', colorOf(calling.name));
    $('#co-st').textContent = 'Đang kết nối...'; $('#co-tm').textContent = '00:00';
    $('#co-sum').classList.remove('on'); $('.call-acts').style.display = '';
    $('#co-tm').style.display = ''; secs = 0; clearInterval(timer);
    ov.classList.add('on');
    link = setTimeout(function () {
      $('#co-st').textContent = 'Đã kết nối';
      timer = setInterval(function () { secs++; $('#co-tm').textContent = fmtTime(secs); }, 1000);
    }, 1200);
  }
  function endCall() {
    if (!calling) return;
    clearTimeout(link); clearInterval(timer);
    callHist.unshift({ n: calling.name, p: calling.num, d: secs, at: stamp() }); callHist = callHist.slice(0, 30); save('mrt_call_hist', callHist);
    $('.call-acts').style.display = 'none'; $('#co-tm').style.display = 'none'; $('#co-st').textContent = 'Kết thúc';
    $('#co-sum-t').textContent = calling.name + ' • thời lượng ' + fmtTime(secs) + ' • đã lưu vào nhật ký';
    $('#co-sum').classList.add('on'); renderCallLists(); toast('Đã lưu cuộc gọi vào nhật ký');
    calling = null;
  }
  $('#co-end').addEventListener('click', endCall);
  $('#co-close').addEventListener('click', function () { ov.classList.remove('on'); });
  ['#co-mute', '#co-spk'].forEach(function (s) {
    $(s).addEventListener('click', function () { var on = $(s).getAttribute('aria-pressed') !== 'true'; $(s).setAttribute('aria-pressed', String(on)); $(s).classList.toggle('on', on); });
  });
  window.mrtStartCall = startCall;

  /* ---------- Lists with empty states ---------- */
  function emptyBox(icon, title, hint, cta, tab) {
    return '<div class="empty"><div class="ico">' + icon + '</div><b>' + title + '</b>' + hint +
      (cta ? '<br><button class="btn soft" data-go="' + tab + '">' + cta + '</button>' : '') + '</div>';
  }
  function bindGo(root) { root.querySelectorAll('[data-go]').forEach(function (b) { b.addEventListener('click', function () { window.mrtGoTab(b.dataset.go); }); }); }
  function renderCalcLists() {
    var rc = $('#recent-calc'), hc = $('#h-calc');
    var recent = calcHist.slice(0, 3);
    rc.innerHTML = recent.length ? recent.map(function (h) { return '<div class="item"><div class="grow mono"><b>' + h.r + '</b><small>' + h.t + '</small></div></div>'; }).join('')
      : '<div class="skeleton" style="width:70%"></div><div class="skeleton" style="width:50%"></div><small>Kết quả vừa tính sẽ hiện ở đây.</small>';
    hc.innerHTML = calcHist.length ? calcHist.map(function (h, i) {
      return '<div class="item"><div class="grow mono"><b>' + h.r + '</b><small>' + h.t + ' • ' + h.at + '</small></div><button class="btn soft" data-reuse="' + i + '" aria-label="Dùng lại kết quả">↩</button></div>';
    }).join('') : emptyBox('🧮', 'Chưa có phép tính nào', 'Thử tính <b class="mono" style="display:inline">12 × 8</b> trên màn Máy tính.', 'Mở Máy tính', 'calc');
    hc.querySelectorAll('[data-reuse]').forEach(function (b) { b.addEventListener('click', function () { setVal(calcHist[b.dataset.reuse].r, true); fresh = true; window.mrtGoTab('calc'); }); });
    bindGo(hc);
  }
  function renderCallLists() {
    var hc = $('#h-calls'), rec = $('#dial-recent');
    hc.innerHTML = callHist.length ? callHist.map(function (h, i) {
      return '<div class="item"><span class="avatar" style="--c:' + colorOf(h.n) + '">' + initial(h.n) + '</span><div class="grow"><b>' + h.n + '</b><small>' + h.p + ' • ' + h.at + ' • ' + fmtTime(h.d) + '</small></div><button class="btn good" data-redial="' + i + '" aria-label="Gọi lại">📞</button></div>';
    }).join('') : emptyBox('📞', 'Chưa có cuộc gọi nào', 'Cuộc gọi bạn thực hiện sẽ được lưu ở đây để gọi lại 1 chạm.', 'Mở bàn phím quay số', 'dial');
    hc.querySelectorAll('[data-redial]').forEach(function (b) { b.addEventListener('click', function () { startCall(callHist[b.dataset.redial].p); }); });
    bindGo(hc);
    var uniq = []; callHist.forEach(function (h) { if (uniq.indexOf(h.p) < 0) uniq.push(h.p); });
    rec.innerHTML = uniq.length ? uniq.slice(0, 4).map(function (p) { return '<button class="btn soft" data-fill="' + p + '">' + p + '</button>'; }).join('')
      : '<small>Chưa có số gọi gần đây.</small>';
    rec.querySelectorAll('[data-fill]').forEach(function (b) { b.addEventListener('click', function () { setDial(b.dataset.fill); }); });
  }
  renderCalcLists(); renderCallLists();

  /* ---------- Contacts ---------- */
  var ctList = $('#ct-list');
  if (ctList) {
    var search = $('#ct-search');
    var saveCt = function () { save('mrt_ct', contacts); };
    var renderCt = function () {
      var q = (search.value || '').toLowerCase();
      var rows = contacts.map(function (c, i) { return { c: c, i: i }; }).filter(function (x) { return !q || (x.c.n + ' ' + x.c.p).toLowerCase().indexOf(q) >= 0; });
      ctList.innerHTML = rows.length ? rows.map(function (x) {
        return '<div class="item"><span class="avatar" style="--c:' + colorOf(x.c.n) + '">' + initial(x.c.n) + '</span><div class="grow"><b>' + x.c.n + '</b><small class="mono">' + x.c.p + '</small></div>' +
          '<button class="btn good" data-call="' + x.i + '" aria-label="Gọi ' + x.c.n + '">📞</button><button class="btn" data-del="' + x.i + '" aria-label="Xóa ' + x.c.n + '">✕</button></div>';
      }).join('') : emptyBox('👥', q ? 'Không tìm thấy liên hệ' : 'Danh bạ đang trống', q ? 'Thử tên khác hoặc thêm liên hệ mới bên dưới.' : 'Thêm người thân hoặc đối tác để gọi chỉ với một chạm.', '', '');
      ctList.querySelectorAll('[data-call]').forEach(function (b) { b.addEventListener('click', function () { var c = contacts[b.dataset.call]; setDial(c.p); startCall(c.p); }); });
      ctList.querySelectorAll('[data-del]').forEach(function (b) { b.addEventListener('click', function () { var c = contacts.splice(Number(b.dataset.del), 1)[0]; saveCt(); renderCt(); toast('Đã xóa ' + c.n); }); });
    };
    search.addEventListener('input', renderCt);
    $('#ct-add').addEventListener('click', function () {
      var n = $('#ct-name').value.trim(), p = $('#ct-num').value.trim();
      if (!n || !p) { toast('Nhập đủ tên và số điện thoại'); return; }
      contacts.unshift({ n: n, p: p }); saveCt(); $('#ct-name').value = ''; $('#ct-num').value = ''; renderCt(); toast('Đã lưu ' + n + ' vào danh bạ');
    });
    renderCt();
  }

  /* ---------- Customisation ---------- */
  var root = document.documentElement;
  function applyKey(px) { root.style.setProperty('--key-size', px + 'px'); var v = $('#ks-val'); if (v) v.textContent = px; var r = $('#ks'); if (r) r.value = px; }
  function applyAccent(c) {
    root.style.setProperty('--accent', c);
    $$('.sw').forEach(function (s) { s.setAttribute('aria-pressed', String(s.dataset.accent === c)); });
  }
  window.mrtSetTheme = function (t, fromSwitch) {
    root.dataset.theme = t; save('mrt_theme', t);
    var sky = document.getElementById('sky-root');
    if (sky && !fromSwitch) sky.classList.toggle('is-night', t === 'dark');
    var sw = sky && sky.querySelector('.u021-sw'); if (sw) sw.setAttribute('aria-checked', String(t === 'dark'));
    if (fromSwitch) toast(t === 'dark' ? 'Đã chuyển sang chủ đề Tối' : 'Đã chuyển sang chủ đề Sáng');
  };
  var DEF = window.__DEFAULTS__;
  if (load('mrt_stamp', '') !== DEF.stamp) { ['mrt_theme', 'mrt_accent', 'mrt_keysz'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); save('mrt_stamp', DEF.stamp); }
  var th = load('mrt_theme', DEF.theme); window.mrtSetTheme(th, false);
  applyAccent(load('mrt_accent', DEF.accent)); applyKey(load('mrt_keysz', DEF.keySize));
  $$('.sw').forEach(function (s) { s.addEventListener('click', function () { applyAccent(s.dataset.accent); save('mrt_accent', s.dataset.accent); toast('Đã đổi màu nhấn'); }); });
  var ks = $('#ks'); if (ks) ks.addEventListener('input', function () { applyKey(ks.value); save('mrt_keysz', Number(ks.value)); });
  var rs = $('#reset-ui'); if (rs) rs.addEventListener('click', function () {
    window.mrtSetTheme(DEF.theme, false); applyAccent(DEF.accent); applyKey(DEF.keySize);
    save('mrt_accent', DEF.accent); save('mrt_keysz', DEF.keySize); toast('Đã khôi phục giao diện mặc định');
  });
  var hcl = $('#h-clear'); if (hcl) hcl.addEventListener('click', function () { calcHist = []; callHist = []; save('mrt_calc_hist', []); save('mrt_call_hist', []); renderCalcLists(); renderCallLists(); toast('Đã xóa lịch sử'); });

  /* extra controls requested during revisions */
  $$('[data-extra-act]').forEach(function (b) {
    b.addEventListener('click', function () {
      var a = b.dataset.extraAct;
      if (a === 'quick_call') window.mrtGoTab('dial'); else if (a === 'export_log') window.mrtGoTab('hist'); else toast(b.textContent.trim());
    });
  });
})();
`}const ne={finance_expense:{tab1:{icon:"💰",label:"Thu / Chi"},tab2:{icon:"📊",label:"Ngân sách"},kpis:[{label:"Tổng thu",val:"18.5M"},{label:"Tổng chi",val:"7.2M"},{label:"Số dư",val:"11.3M"}],secTitle:"Sổ giao dịch thu chi",placeholder:"VD: Chi ăn trưa 65.000đ hoặc Thu lương...",btnLabel:"+ Ghi sổ"},booking_schedule:{tab1:{icon:"📅",label:"Lịch hẹn"},tab2:{icon:"👥",label:"Khách hàng"},kpis:[{label:"Hôm nay",val:"8 lịch"},{label:"Đã xác nhận",val:"6"},{label:"Còn trống",val:"4 slot"}],secTitle:"Danh sách lịch hẹn",placeholder:"VD: 14:30 - Anh Minh (Tư vấn)...",btnLabel:"+ Đặt lịch"},device_bridge:{tab1:{icon:"🔗",label:"Kết nối"},tab2:{icon:"⌨",label:"Điều khiển"},kpis:[{label:"Thiết bị",val:"Online"},{label:"Độ trễ",val:"12 ms"},{label:"Kênh",val:"LAN/ADB"}],secTitle:"Hàng đợi lệnh & Phím tắt PC ↔ Mobile",placeholder:"VD: Gửi Ctrl+V hoặc mở ứng dụng...",btnLabel:"▶ Gửi lệnh"},ai_assistant:{tab1:{icon:"🤖",label:"Trợ lý AI"},tab2:{icon:"⚡",label:"Tác vụ"},kpis:[{label:"Trạng thái",val:"Sẵn sàng"},{label:"Tác vụ",val:"Đa bước"},{label:"Phản hồi",val:"< 1s"}],secTitle:"Phiên hội thoại & Tác vụ AI",placeholder:"Nhập lệnh hoặc câu hỏi cho AI...",btnLabel:"✨ Chạy AI"},web_landing:{tab1:{icon:"🌐",label:"Trang chủ"},tab2:{icon:"✨",label:"Tính năng"},kpis:[{label:"Bố cục",val:"Responsive"},{label:"Tốc độ",val:"99/100"},{label:"Giao diện",val:"Hiện đại"}],secTitle:"Các khối nội dung & Thành phần trang",placeholder:"Thêm section hoặc CTA mới...",btnLabel:"+ Thêm khối"},pos_sales:{tab1:{icon:"🛒",label:"Thu ngân"},tab2:{icon:"📦",label:"Kho hàng"},kpis:[{label:"Đơn hôm nay",val:"24"},{label:"Doanh thu",val:"4.8M"},{label:"Tồn kho",val:"Ổn định"}],secTitle:"Đơn hàng & Sản phẩm bán chạy",placeholder:"Thêm sản phẩm hoặc mã đơn...",btnLabel:"+ Tạo đơn"}};function ae(t,e){const n=ne[t.domain]||{tab1:{icon:"🏠",label:"Chính"},tab2:{icon:"📋",label:"Nghiệp vụ"},kpis:[{label:"Màn hình",val:String((t.screens||[]).length||3)},{label:"Tính năng",val:String((t.bullets||[]).length||3)},{label:"Phiên bản",val:`v${t.revisionNumber||1}`}],secTitle:`Nghiệp vụ: ${t.name||"Ứng dụng"}`,placeholder:"Thêm mục hoặc tác vụ mới...",btnLabel:"+ Thêm"},i=(t.presetItems||t.screens||[]).slice(0,5).map((s,c)=>({t:s,done:c===0})),a=(t.screens||[]).map((s,c)=>`<div class="item"><b>${c+1}. ${M(s)}</b><span class="badge">Sẵn sàng</span></div>`).join("");return{tabs:[{id:"main",icon:n.tab1.icon,label:n.tab1.label},{id:"manage",icon:n.tab2.icon,label:n.tab2.label},{id:"custom",icon:"🎨",label:"Giao diện"}],html:`
  <section class="pane" data-pane="main" aria-label="${M(n.tab1.label)}">
    <div class="kpis">
      ${n.kpis.map(s=>`<div class="kpi"><span>${M(s.label)}</span><b>${M(s.val)}</b></div>`).join("")}
    </div>
    <div class="card">
      <p class="sec">${M(n.secTitle)}</p>
      <form id="ws-form" class="row" style="margin-bottom:12px">
        <input class="field" id="ws-input" type="text" placeholder="${M(n.placeholder)}" aria-label="Mục mới" required />
        <button class="btn primary" type="submit">${M(n.btnLabel)}</button>
      </form>
      <input class="field" id="ws-search" type="search" placeholder="Tìm nhanh..." aria-label="Tìm nhanh" style="margin-bottom:12px" />
      <div id="ws-list"></div>
    </div>
  </section>
  <section class="pane" data-pane="manage" aria-label="${M(n.tab2.label)}">
    <div class="card">
      <p class="sec">Màn hình &amp; Chức năng theo phân tích</p>
      ${a||'<div class="empty">Chưa có danh sách màn hình</div>'}
    </div>
  </section>
  ${wt(e)}`,js:String.raw`
(function () {
  var items = ${JSON.stringify(i)};
  var list = document.getElementById('ws-list');
  var search = document.getElementById('ws-search');
  function render() {
    var q = (search && search.value || '').toLowerCase();
    var filtered = items.map(function (it, i) { return { it: it, i: i }; }).filter(function (x) { return !q || String(x.it.t).toLowerCase().indexOf(q) >= 0; });
    list.innerHTML = filtered.length ? filtered.map(function (x) {
      return '<div class="item"><div class="grow"><b>' + (x.it.done ? '✅ ' : '◻ ') + x.it.t + '</b></div><button class="btn soft" data-i="' + x.i + '">' + (x.it.done ? 'Mở lại' : 'Xong') + '</button></div>';
    }).join('') : '<div class="empty"><div class="ico">📋</div><b>Không có mục phù hợp</b>Thêm mục đầu tiên ở ô phía trên.</div>';
    list.querySelectorAll('[data-i]').forEach(function (b) { b.addEventListener('click', function () { var it = items[b.dataset.i]; it.done = !it.done; render(); if (it.done && window.mrtToast) window.mrtToast('Hoàn tất: ' + it.t); }); });
  }
  if (search) search.addEventListener('input', render);
  document.getElementById('ws-form').addEventListener('submit', function (e) {
    e.preventDefault(); var v = document.getElementById('ws-input').value.trim(); if (!v) return;
    items.unshift({ t: v, done: false }); document.getElementById('ws-input').value = ''; render(); if (window.mrtToast) window.mrtToast('Đã thêm: ' + v);
  });
  var root = document.documentElement, DEF = window.__DEFAULTS__ || { theme: 'dark', accent: '#38bdf8' };
  window.mrtSetTheme = function (t, fromSwitch) {
    root.dataset.theme = t;
    var sky = document.getElementById('sky-root');
    if (sky && !fromSwitch) sky.classList.toggle('is-night', t === 'dark');
    if (fromSwitch && window.mrtToast) window.mrtToast(t === 'dark' ? 'Đã chuyển chủ đề Tối' : 'Đã chuyển chủ đề Sáng');
  };
  document.querySelectorAll('.sw').forEach(function (s) {
    s.addEventListener('click', function () {
      root.style.setProperty('--accent', s.dataset.accent);
      document.querySelectorAll('.sw').forEach(function (x) { x.setAttribute('aria-pressed', String(x === s)); });
      if (window.mrtToast) window.mrtToast('Đã đổi màu nhấn');
    });
  });
  var rs = document.getElementById('reset-ui');
  if (rs) rs.addEventListener('click', function () { window.mrtSetTheme(DEF.theme, false); root.style.setProperty('--accent', DEF.accent); });
  window.mrtSetTheme(DEF.theme, false);
  render();
})();
`}}function ie(){return{html:`
  <section class="pane" data-pane="main" aria-label="Giả lập vị trí GPS">
    <div class="card">
      <p class="sec">Địa điểm nhanh</p>
      <div class="row" style="margin-bottom:12px">
        <button class="btn soft" data-lat="21.028511" data-lng="105.852020">Hà Nội</button>
        <button class="btn soft" data-lat="10.772110" data-lng="106.698278">TP.HCM</button>
        <button class="btn soft" data-lat="16.061044" data-lng="108.227319">Đà Nẵng</button>
      </div>
      <div class="row" style="margin-bottom:12px">
        <input class="field mono" id="gps-lat" value="21.028511" aria-label="Vĩ độ" />
        <input class="field mono" id="gps-lng" value="105.852020" aria-label="Kinh độ" />
      </div>
      <button class="btn good" id="btn-mock-go" style="width:100%;height:56px">▶ Bắt đầu giả lập vị trí</button>
      <div class="item" style="margin:16px 0 0"><div class="grow"><b id="gps-title">Sẵn sàng</b><small id="gps-status">Chọn địa điểm rồi nhấn bắt đầu.</small></div></div>
    </div>
  </section>`,js:String.raw`
(function () {
  var la = document.getElementById('gps-lat'), ln = document.getElementById('gps-lng');
  document.querySelectorAll('[data-lat]').forEach(function (b) { b.addEventListener('click', function () { la.value = b.dataset.lat; ln.value = b.dataset.lng; document.getElementById('gps-status').textContent = 'Đã chọn ' + b.textContent; }); });
  document.getElementById('btn-mock-go').addEventListener('click', function () {
    document.getElementById('gps-title').textContent = '🟢 Đang phát tọa độ giả lập';
    document.getElementById('gps-status').textContent = la.value + ', ' + ln.value;
    if (window.mrtToast) window.mrtToast('Đã bật giả lập vị trí');
  });
})();
`}}function re(t,e=null){const n=e?.uiSpec||{},i=(t.theme||n.theme)==="light"?"light":"dark",a=t.accentColor||n.accentColor||"#38bdf8",s=t.layoutMode||n.layoutMode||"standard",c=n.glassStyle||t.glassStyle||"none",r=n.radius||"soft",l=r==="round"?{s:24,l:32}:r==="square"?{s:6,l:10}:{s:16,l:24},o=Math.max(14,Math.min(26,Number(n.keySize)||18)),d=/^assets\/icon-[a-z0-9]+\.(png|jpg|webp)$/.test(String(n.appIcon||""))?n.appIcon:"",u=JSON.stringify({theme:i,accent:a,radiusKind:r,keySize:o,glassStyle:c}),m=Number(e?.revisionNumber||t.revisionNumber||1),g=t.requirementFlags||{},p=t.extraFeatures?.length?t.extraFeatures:n.extraFeatures||[],x=t.extraControls?.length?t.extraControls:n.extraControls||[],w=(t.platforms||[]).map(B=>B.toUpperCase()).join(" • "),v=mt("039"),f=Kt(),k=Jt();let A,S,P;if(t.domain==="calculator_dialer")A=[{id:"calc",icon:"🧮",label:"Tính"},{id:"dial",icon:"📞",label:"Gọi"},...g.contacts?[{id:"contacts",icon:"👥",label:"Danh bạ"}]:[],...g.customizable?[{id:"custom",icon:"🎨",label:"Giao diện"}]:[],{id:"hist",icon:"🕘",label:"Lịch sử"}],S=[Xt(),Qt(),g.contacts?Yt():"",g.customizable?wt(k):"",Zt()].join(`
`),P=ee();else if(t.domain==="gps_mock"){const B=ie();A=[{id:"main",icon:"📍",label:"Vị trí"}],S=B.html,P=B.js}else{const B=ae(t,k);A=B.tabs,S=B.html,P=B.js}const _=p.length?`<div class="chips">${p.map(B=>`<span class="chip">✓ ${M(B)}</span>`).join("")}</div>`:"",$=x.filter(B=>B&&B.action!=="custom_note"),y=$.length?`<div class="chips">${$.map(B=>`<button type="button" class="btn soft" data-extra-act="${M(B.action||"")}">${M(B.label)}</button>`).join("")}</div>`:"",H=s==="compact"?".app{padding-top:8px}.card{padding:12px}":"",j=!!n.hideHeader,W=!!n.hideTitle,V=!!n.hideSubtitle,E=n.customTitle||t.name,I=n.customSubtitle||`${w} • Thiết kế: Quốc Anh (UX/UI)`,z=j?"":`<header class="hdr">
    <div class="hdr-id">
      ${d?`<img class="app-ico" src="${M(d)}" alt="" />`:""}
      <div>
        ${W?"":`<h1>${M(E)}</h1>`}
        ${V?"":`<small>${M(I)}</small>`}
      </div>
    </div>
    <span class="badge">v${m}</span>
  </header>`;return`<!DOCTYPE html>
<html lang="vi" data-theme="${i}" data-glass="${M(c)}" style="--accent:${M(a)};--rad:${l.s}px;--rad-l:${l.l}px;--key-size:${o}px">
<head>
<meta charset="UTF-8" />
${d?`<base href="/preview/${M(t.slug)}/" />`:""}
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${M(t.name)} — Preview v${m}</title>
${v.license}
${f.license}
${k.license}
<style>
${Ut}
${zt}
/* ---- Lucian #039 Sliding pill tabs (verbatim) ---- */
${v.css}
/* ---- Lucian #435 Toast notifications (verbatim) ---- */
${f.css}
/* ---- Lucian #021 Day-night sky switch (verbatim) ---- */
${k.css}
/* adaptations */
.u021{width:100%;height:auto}
${H}
</style>
</head>
<body>
<div class="app">
  ${z}
  ${_}
  ${y}
  <main>
${S}
  </main>
  <nav class="dock" aria-label="Điều hướng chính">
    <div class="ux u039" id="dock-tabs">
      <div class="u039-tabs" role="tablist" aria-label="Chức năng">
        <span class="u039-pill" aria-hidden="true"></span>
        ${Wt(A)}
      </div>
    </div>
  </nav>
</div>
${t.domain==="calculator_dialer"?te:""}
<div class="toasts"><div class="ux u435" id="toast-root"><section class="u435-rg" aria-label="Thông báo"></section></div></div>
<script>window.__DEFAULTS__ = ${JSON.stringify({theme:i,accent:a,keySize:o,stamp:u})};<\/script>
<script>${qt}<\/script>
<script>${f.js}<\/script>
<script>${k.js}<\/script>
<script>${P}<\/script>
</body>
</html>
`}var Ct={};const oe=[{id:"gps_mock",label:"GPS Mock & Location Utility",keywords:["gps","mock location","gia lap vi tri","gia lap gps","toa do gps","latitude","longitude","fake gps","geofence","gpx"]},{id:"pos_sales",label:"POS & Retail Sales",keywords:["pos","ban hang","hoa don","thu ngan","tinh tien","retail","kho hang","ton kho","cafe","quan an","nha hang","sieu thi"]},{id:"finance_expense",label:"Tài chính & Quản lý Thu Chi",keywords:["thu chi","chi tieu","tai chinh","ngan sach","cong no","ke toan","so quy","expense","budget","finance","wallet","dong tien"]},{id:"booking_schedule",label:"Đặt lịch & Quản lý Lịch hẹn",keywords:["dat lich","lich hen","booking","appointment","thoi khoa bieu","lich lam viec","phong kham","spa","san bong","lich trinh"]},{id:"device_bridge",label:"Kết nối & Điều khiển Thiết bị (PC ↔ Mobile)",keywords:["android pc","pc android","dieu khien windows","dieu khien may tinh","ket noi dien thoai","truyen file","adb","remote desktop","mirror","screen share","ban phim ao","chuot ao"]},{id:"ai_assistant",label:"Trợ lý AI & Tự động hóa",keywords:["tro ly ai","tro ly ao","ai agent","chatbot","giong noi","voice assistant","tu dong hoa","automation","ocr","gemini","llm"]},{id:"web_landing",label:"Website & Giao diện Trực tuyến",keywords:["website","landing page","trang web","portfolio","kinh long","liquid glass","glassmorphism","gioi thieu san pham","blog","web app"]},{id:"notes_tasks",label:"Notes, Tasks & Checklist",keywords:["ghi chu","note","todo","checklist","nhac viec","cong viec","task","kanban","nhat ky","diary","reminder"]},{id:"calculator_dialer",label:"Máy tính & Gọi điện (Calculator & Dialer)",keywords:["calculator","phep tinh","may tinh bo tui","may tinh cam tay","goi dien","cuoc goi","dialer","quay so","nghe goi","phone call","bam so","danh ba"]},{id:"records_crm",label:"Quản lý Hồ sơ & Vận hành (CRM/Operations)",keywords:["quan ly","nhan khau","nhan su","khach hang","ho so","cu dan","sinh vien","hoc sinh","benh nhan","phong tro","crm","erp","hr","member","resident","patient"]}];function Q(t){return String(t||"").replace(/[đĐ]/g,"d").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function ct(t){return` ${Q(t).replace(/[^a-z0-9]+/g," ").trim()} `}function yt(t,e){return e.length<=4?t.includes(` ${e} `):t.includes(e)}function kt(t="",e=""){const n=ct(t),i=ct(e);let a=null;for(const s of oe){let c=0;for(const r of s.keywords)yt(n,r)&&(c+=3),yt(i,r)&&(c+=2);c>0&&(!a||c>a.score)&&(a={def:s,score:c})}return a?{domain:a.def.id,domainLabel:a.def.label}:{domain:"smart_workspace",domainLabel:"Smart Business Workspace"}}const se=[{id:"contacts",label:"Danh bạ / xem liên hệ",re:/danh ba|contact|lien he|so dien thoai da luu/},{id:"customizable",label:"Giao diện tùy chỉnh (màu / chủ đề)",re:/tuy chinh|tuy bien|customi[sz]|theme|doi mau|doi giao dien|ca nhan hoa/},{id:"dialer",label:"Bàn phím quay số / gọi điện",re:/quay so|ban phim|goi dien|cuoc goi|dialer|keypad/},{id:"calculator",label:"Máy tính cơ bản (+ − × ÷)",re:/may tinh|calculator|phep tinh|tinh toan/},{id:"history",label:"Lịch sử / nhật ký",re:/lich su|nhat ky|history|log/},{id:"export",label:"Xuất dữ liệu / báo cáo",re:/xuat|export|bao cao|report|csv/},{id:"search",label:"Tìm kiếm nhanh",re:/tim kiem|search|loc nhanh/},{id:"offline",label:"Lưu cục bộ / offline",re:/offline|luu cuc bo|khong can mang/}],le=/(?:^| )(?:khong|dung|bo|loai tru)(?: (?:can|co|lam|dung|bao gom|ho tro|muon|them|chuc nang|tinh nang|man hinh)){0,3} ?$/;function ce(t,e){return le.test(t.slice(Math.max(0,e-40),e))}function de(t,e){const n=new RegExp(t.re.source,"g");let i;for(;i=n.exec(e);){if(!ce(e,i.index))return!0;i[0].length===0&&(n.lastIndex+=1)}return!1}function Tt(t="",e=""){const n=ct(`${t} ${e}`),i={},a=[];for(const s of se){const c=de(s,n);i[s.id]=c,c&&a.push({id:s.id,label:s.label})}return{flags:i,matched:a}}function St(t="",e=""){const n=String(e||t||"").trim();if(!n)return[];const i=n.split(/[\n.;•+|]+|\s*[-–—]\s+|,\s+|\s+(?:và|gồm|bao gồm|kèm|hỗ trợ|với)\s+/i).map(c=>c.trim()).filter(c=>c.length>=4&&c.length<=120),a=new Set,s=[];for(const c of i){const r=Q(c);if(!(!r||a.has(r))&&(a.add(r),s.push(c),s.length>=6))break}return s}function N(t){return String(t||"").replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\r?\n/g," ")}function K(t){return String(t||"").replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\$/g,"\\$").replace(/\r?\n/g," ")}function Y(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ue(t){const e=String(t||"").split(/[;.\n,]+/).map(n=>n.trim()).filter(n=>n.length>=4);return e.length>0?e.slice(0,8):["Quản lý dữ liệu cục bộ an toàn","Xử lý nghiệp vụ theo thời gian thực","Xuất báo cáo & bảo hành SLA"]}async function pe({name:t,description:e,domain:n,geminiApiKey:i=""}){const a=String(i||Ct.GEMINI_API_KEY||"").trim();if(!a)return null;try{const s=new AbortController,c=setTimeout(()=>s.abort(),7e3),r=[`App Name: ${t}`,`Domain: ${n}`,`Requirements: ${e||t}`,"Return strict JSON with keys:",'{"tagline":"short 1-line summary","guideSteps":["step 1","step 2","step 3","step 4"],"presetItems":["item 1","item 2","item 3","item 4"]}'].join(`
`),l=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(a)}`,{method:"POST",headers:{"Content-Type":"application/json"},signal:s.signal,body:JSON.stringify({contents:[{parts:[{text:r}]}],generationConfig:{responseMimeType:"application/json",temperature:.3}})});if(clearTimeout(c),!l.ok)return null;const d=(await l.json())?.candidates?.[0]?.content?.parts?.[0]?.text||"",u=JSON.parse(d);return{tagline:typeof u.tagline=="string"?u.tagline.slice(0,120):"",guideSteps:Array.isArray(u.guideSteps)?u.guideSteps.map(m=>String(m||"").trim()).filter(Boolean).slice(0,6):[],presetItems:Array.isArray(u.presetItems)?u.presetItems.map(m=>String(m||"").trim()).filter(Boolean).slice(0,6):[]}}catch{return null}}function dt({name:t,slug:e,safeId:n,pkgSlug:i,description:a="",platforms:s=["windows","android"],warrantyMonths:c=24,aiSpec:r=null,blueprint:l=null}){const o=String(t||"MRT Smart App").trim(),d=String(a||o).trim(),u=kt(o,d),m=l?.domain||u.domain,g=l?.domainLabel||u.domainLabel,p=ue(d),x=Array.isArray(l?.uiSpec?.screens)?l.uiSpec.screens:[],w=Array.isArray(l?.requirementTrace)?l.requirementTrace.map(k=>k?.label).filter(Boolean):[],v=m==="gps_mock"?['Bước 1: Mở Cài đặt Điện thoại -> Giới thiệu điện thoại -> Chạm 7 lần vào "Số bản dựng" để bật Tùy chọn nhà phát triển.',"Bước 2: Vào Tùy chọn nhà phát triển -> Ứng dụng vị trí mô phỏng (Mock Location App) -> Chọn ứng dụng này.","Bước 3: Cấp quyền Vị trí chính xác (ACCESS_FINE_LOCATION) và bật GPS trên thiết bị.","Bước 4: Chọn thành phố mẫu hoặc nhập Lat/Lng rồi nhấn Bắt đầu Giả lập GPS; trên Windows dùng ADB để điều khiển thiết bị qua USB."]:m==="calculator_dialer"?["Bước 1: Sử dụng bàn phím số 0-9 và các phép tính (+, -, ×, ÷, %) để tính toán nhanh với lịch sử tự động lưu.","Bước 2: Chuyển sang tab Gọi điện (Dialer) hoặc bấm nút Gọi nhanh để quay số trực tiếp trên Android (Intent ACTION_DIAL) / Windows.","Bước 3: Lưu danh bạ thường dùng để gọi 1 chạm và đồng bộ nhật ký cuộc gọi cục bộ."]:l?.programmingDirection?.length?l.programmingDirection.slice(0,6):p,f=l?.uiSpec||{};return{name:o,slug:e,safeId:n,pkgSlug:i||e.replace(/[^a-z0-9]/g,"").slice(0,20)||"mrtapp",description:d,platforms:Array.isArray(s)&&s.length>0?s:["windows"],warrantyMonths:Number(c)||24,domain:m,domainLabel:g,bullets:w.length?w:p,tagline:r?.tagline||l?.problemSummary||d.slice(0,110),guideSteps:r?.guideSteps?.length?r.guideSteps:v,presetItems:r?.presetItems?.length?r.presetItems:x.length?x:w.length?w:p,theme:f.theme==="light"?"light":"dark",accentColor:f.accentColor||"#38bdf8",layoutMode:f.layoutMode||"standard",glassStyle:f.glassStyle||"none",extraFeatures:Array.isArray(f.extraFeatures)?f.extraFeatures:[],extraControls:Array.isArray(f.extraControls)?f.extraControls:[],screens:Array.isArray(f.screens)?f.screens:[],revisionNumber:Number(l?.revisionNumber)||1,requirementFlags:l?.requirementFlags||Tt(o,d).flags,revisionSummary:l?.revisionSummary||"",programmingDirection:Array.isArray(l?.programmingDirection)?l.programmingDirection:[]}}function he(t,e,n,i){const a=i.map(l=>l.toUpperCase()).join(" + ");if(t==="calculator_dialer")return{problemSummary:`Xây dựng ứng dụng "${e}" kết hợp Máy tính cá nhân chính xác và module Quay số / Thực hiện cuộc gọi (${a}).`,programmingDirection:["Tách Engine tính toán biểu thức (ArithmeticState + History Stack) độc lập khỏi lớp UI để dùng chung giữa Desktop & Mobile.","Thiết kế màn hình chính 2 phân khu / 2 tab rõ ràng: Máy tính bấm số lớn dễ thao tác & Bàn phím gọi điện (Dialer + Danh bạ gọi nhanh).","Trên Android: tích hợp Intent.ACTION_DIAL mở trình gọi hệ thống không cần xin quyền nguy hiểm, kèm lưu nhật ký cuộc gọi cục bộ bằng SharedPreferences/JSON.","Trên Windows: dựng WinForms Split UI gồm Bàn phím Máy tính + Bộ quay số & Nhật ký cuộc gọi + hỗ trợ tel: URI / ADB Dial.","Lưu trữ lịch sử phép tính và danh bạ gọi nhanh cục bộ (JSON / LocalStorage) để mở lại không mất dữ liệu."],modules:[{name:"CalculatorEngine",owner:"AGENT-TL-05 Tuấn Kiệt",detail:"Bộ xử lý phép tính, bộ nhớ lịch sử và kiểm tra chia cho 0"},{name:"Dialer & QuickCall",owner:"AGENT-AND-10 Phúc Thịnh",detail:"Quay số, danh bạ gọi nhanh, đồng hồ đếm thời lượng cuộc gọi"},{name:"Adaptive UI Shell",owner:"AGENT-UX-03 Quốc Anh",detail:"Giao diện 2 tab Máy tính / Cuộc gọi tương thích cảm ứng & desktop"},{name:"Local Persistence",owner:"AGENT-BE-12 Linh Trần",detail:"Lưu lịch sử phép tính, danh bạ & log cuộc gọi offline-first"}],screens:["Màn hình Máy tính (Calculator + History)","Màn hình Gọi điện (Dialer + Quick Contacts)","Nhật ký Cuộc gọi & Cài đặt"]};if(t==="gps_mock")return{problemSummary:`Xây dựng công cụ giả lập vị trí GPS & điều khiển tọa độ đa nền tảng (${a}) cho "${e}".`,programmingDirection:["Tách lớp MockLocationController quản lý tọa độ Lat/Lng, tốc độ di chuyển và lộ trình GPX.","Tích hợp bản đồ trực quan, danh sách thành phố mẫu và lưu tọa độ yêu thích cục bộ.","Android dùng LocationManager.setTestProviderLocation + quyền ACCESS_MOCK_LOCATION; Windows hỗ trợ xuất lệnh ADB điều khiển nhanh."],modules:[{name:"Coordinate & Map Core",owner:"AGENT-ARC-04 Huy Hoàng",detail:"Xử lý Lat/Lng, preset tọa độ và xuất GPX"},{name:"Mock Provider Service",owner:"AGENT-AND-10 Phúc Thịnh",detail:"Cấu hình Test Provider & Developer Options trên Android"},{name:"ADB Desktop Bridge",owner:"AGENT-WIN-11 Bảo Long",detail:"Đồng bộ tọa độ từ Windows PC xuống thiết bị qua ADB"}],screens:["Bảng điều khiển Tọa độ & Bản đồ","Danh sách Tọa độ đã lưu","Hướng dẫn Developer Options & ADB"]};if(t==="pos_sales")return{problemSummary:`Xây dựng phần mềm bán hàng POS & quản lý kho cho "${e}" trên ${a}.`,programmingDirection:["Thiết kế mô hình Sản phẩm - Giỏ hàng - Hóa đơn - Tồn kho đồng bộ theo thời gian thực.","Hỗ trợ tìm nhanh sản phẩm, tính tổng tiền tự động, xuất hóa đơn/CSV và lưu dữ liệu offline-first.","Tối ưu thao tác thu ngân 1 chạm trên màn hình cảm ứng Android và bàn phím/chuột trên Windows."],modules:[{name:"POS Checkout & Cart",owner:"AGENT-WIN-11 Bảo Long",detail:"Chọn món, tính tiền, chiết khấu & thanh toán"},{name:"Inventory & Sync",owner:"AGENT-BE-12 Linh Trần",detail:"Trừ tồn kho tức thời và lưu sổ bán hàng"},{name:"Mobile POS UI",owner:"AGENT-AND-10 Phúc Thịnh",detail:"Màn hình bán hàng gọn nhẹ trên Android"}],screens:["Quầy Thu ngân (POS)","Kho hàng & Doanh thu","Lịch sử Hóa đơn"]};if(t==="notes_tasks")return{problemSummary:`Xây dựng ứng dụng ghi chú, danh sách công việc & nhắc việc "${e}" (${a}).`,programmingDirection:["Xây dựng cấu trúc TaskItem (Tiêu đề, Nhóm, Ưu tiên, Trạng thái hoàn thành, Thời hạn).","Cung cấp bộ lọc nhanh (Tất cả / Đang làm / Hoàn tất), tìm kiếm tức thì và lưu cục bộ."],modules:[{name:"Task Store & Filter",owner:"AGENT-BE-12 Linh Trần",detail:"CRUD công việc, tìm kiếm và xuất CSV"},{name:"Checklist UX",owner:"AGENT-UX-03 Quốc Anh",detail:"Thao tác đánh dấu hoàn thành 1 chạm"}],screens:["Danh sách Công việc & Ghi chú","Thống kê Tiến độ"]};if(t==="finance_expense")return{problemSummary:`Xây dựng ứng dụng Tài chính & Thu chi "${e}" theo dõi dòng tiền, ngân sách và báo cáo (${a}).`,programmingDirection:["Thiết kế TransactionEntity (Khoản thu/chi, Danh mục, Ví/Tài khoản, Số tiền, Ngày giao dịch, Ghi chú).","Tạo màn hình Tổng quan số dư, biểu đồ thu/chi theo danh mục và bộ lọc theo tháng/tuần.","Hỗ trợ nhập nhanh giao dịch trong 3 giây, cảnh báo vượt ngân sách và xuất bảng kê CSV."],modules:[{name:"Ledger & Budget Core",owner:"AGENT-BE-12 Linh Trần",detail:"Sổ cái thu chi, tính số dư và cảnh báo hạn mức"},{name:"Analytics & Charts",owner:"AGENT-UX-03 Quốc Anh",detail:"Biểu đồ cơ cấu chi tiêu & báo cáo tháng"},{name:"Local Vault & CSV",owner:"AGENT-TL-05 Tuấn Kiệt",detail:"Lưu cục bộ an toàn & xuất file CSV"}],screens:["Tổng quan Số dư & Thu/Chi","Sổ Giao dịch & Nhập nhanh","Ngân sách & Báo cáo"]};if(t==="booking_schedule")return{problemSummary:`Xây dựng hệ thống Đặt lịch & Quản lý Lịch hẹn "${e}" (${a}) trực quan, tránh trùng giờ.`,programmingDirection:["Xây dựng BookingSlot (Khách hàng/Tiêu đề, Khung giờ bắt đầu–kết thúc, Trạng thái: Chờ / Xác nhận / Hoàn tất).","Kiểm tra xung đột khung giờ tự động khi tạo hoặc dời lịch hẹn.","Hiển thị lịch theo ngày/tuần, tìm kiếm nhanh và nhắc lịch sắp tới."],modules:[{name:"Schedule Conflict Engine",owner:"AGENT-TL-05 Tuấn Kiệt",detail:"Kiểm tra trùng lịch & quản lý khung giờ"},{name:"Calendar & Slot UI",owner:"AGENT-UX-03 Quốc Anh",detail:"Lịch ngày/tuần & đặt lịch 1 chạm"},{name:"Customer & Reminder",owner:"AGENT-BE-12 Linh Trần",detail:"Lưu hồ sơ khách & trạng thái lịch hẹn"}],screens:["Lịch hẹn Hôm nay & Tuần","Đặt lịch mới & Kiểm tra trống","Danh sách Khách & Trạng thái"]};if(t==="device_bridge")return{problemSummary:`Xây dựng công cụ kết nối & điều khiển thiết bị "${e}" giữa Android và Windows PC (${a}).`,programmingDirection:["Tách lớp DeviceTransport (ADB / WebSocket / LAN HTTP) để phát hiện thiết bị và truyền lệnh độ trễ thấp.","Xây dựng bảng điều khiển 2 chiều: gửi phím/chuột/lệnh nhanh, đồng bộ clipboard và truyền file.","Hiển thị trạng thái kết nối thời gian thực, nhật ký lệnh và cơ chế tự kết nối lại khi rớt mạng."],modules:[{name:"Device Bridge Transport",owner:"AGENT-WIN-11 Bảo Long",detail:"Kết nối ADB/LAN, gửi lệnh & truyền file"},{name:"Remote Control Panel",owner:"AGENT-UX-03 Quốc Anh",detail:"Bàn phím điều khiển, phím tắt & clipboard"},{name:"Android Companion",owner:"AGENT-AND-10 Phúc Thịnh",detail:"Dịch vụ nhận lệnh & phản hồi trạng thái trên Android"}],screens:["Kết nối Thiết bị & Trạng thái","Bảng Điều khiển & Phím tắt","Truyền File & Nhật ký Lệnh"]};if(t==="ai_assistant")return{problemSummary:`Xây dựng Trợ lý AI & Tự động hóa "${e}" (${a}) bám sát yêu cầu: ${n||e}.`,programmingDirection:["Thiết kế Prompt/Intent Router tách biệt giữa hội thoại tự nhiên và thực thi tác vụ có cấu trúc.","Hỗ trợ ngữ cảnh đa lượt, phản hồi nhanh (streaming/voice) và lưu lịch sử phiên làm việc.","Cung cấp cấu hình API Key / mô hình AI, nhật ký thực thi và nút chạy lại tác vụ 1 chạm."],modules:[{name:"AI Orchestrator",owner:"AGENT-ARC-04 Huy Hoàng",detail:"Điều phối prompt, ngữ cảnh và gọi công cụ"},{name:"Assistant Chat & Voice UI",owner:"AGENT-UX-03 Quốc Anh",detail:"Khung chat/giọng nói & thẻ kết quả trực quan"},{name:"Session History Store",owner:"AGENT-BE-12 Linh Trần",detail:"Lưu hội thoại, cấu hình model & log tác vụ"}],screens:["Trợ lý Hội thoại & Tác vụ","Quy trình Tự động hóa","Cấu hình Model & API"]};if(t==="web_landing")return{problemSummary:`Xây dựng Website / Giao diện trực tuyến "${e}" (${a}) theo đúng nội dung: ${n||e}.`,programmingDirection:["Tổ chức bố cục rõ ràng: Hero đúng chủ đề, khu vực tính năng/sản phẩm cốt lõi, bảng giá/thông tin và CTA.","Thiết kế responsive chuẩn Desktop & Mobile, hỗ trợ chuyển chủ đề (Sáng/Tối/Kính lỏng) mượt mà.","Tối ưu tốc độ tải, điều hướng mượt và form liên hệ/tương tác hoạt động ngay."],modules:[{name:"Visual Layout & Theme",owner:"AGENT-UX-03 Quốc Anh",detail:"Bố cục Hero, thẻ nội dung & hiệu ứng hiện đại"},{name:"Interactive Sections",owner:"AGENT-TL-05 Tuấn Kiệt",detail:"Bộ lọc, tab, form tương tác & đa thiết bị"},{name:"SEO & Export Bundle",owner:"AGENT-BE-12 Linh Trần",detail:"Tối ưu metadata & đóng gói HTML/CSS/JS sạch"}],screens:["Trang chủ & Hero đúng chủ đề","Khu vực Tính năng / Sản phẩm","Liên hệ & Cấu hình Giao diện"]};if(t==="records_crm")return{problemSummary:`Xây dựng hệ thống Quản lý "${e}" (${a}) theo sát nghiệp vụ: ${n||e}.`,programmingDirection:[`Chuẩn hóa thực thể dữ liệu cho "${e}" (Mã, Tên/Tiêu đề, Phân nhóm, Trạng thái xử lý, Ghi chú, Ngày cập nhật).`,"Xây dựng bảng/danh sách quản lý kèm tìm kiếm tức thì, lọc theo trạng thái và thao tác Thêm/Sửa/Xóa 1 chạm.","Tích hợp thẻ thống kê tổng quan theo trạng thái, lưu cục bộ an toàn và xuất báo cáo CSV."],modules:[{name:"Records CRUD & Filter",owner:"AGENT-BE-12 Linh Trần",detail:"Lưu trữ hồ sơ, tìm kiếm & lọc theo trạng thái"},{name:"Management Dashboard UI",owner:"AGENT-UX-03 Quốc Anh",detail:"Bảng quản lý, thẻ KPI & form nhập liệu nhanh"},{name:"Export & Packaging",owner:"AGENT-TL-05 Tuấn Kiệt",detail:"Xuất CSV & đóng gói đa nền tảng"}],screens:[`Danh sách & Quản lý ${e}`,"Thêm / Cập nhật Hồ sơ","Thống kê & Xuất CSV"]};const s=St(e,n),c=s.length>=2?s.slice(0,4).map((l,o)=>`${o+1}. ${l.slice(0,48)}`):[`Không gian chính: ${e}`,"Quản lý Dữ liệu & Tác vụ","Cấu hình & Báo cáo"],r=s.length>0?[`Xây dựng đúng trọng tâm "${e}" với ${s.length} đầu mục từ mô tả: ${s.join(" • ")}.`,"Tổ chức mô hình dữ liệu và luồng thao tác bám sát từng chức năng người dùng nêu, tránh thêm màn hình thừa.","Hỗ trợ tìm kiếm, lưu cục bộ offline-first và đồng bộ giao diện Desktop + Mobile."]:[`Chuẩn hóa mô hình dữ liệu & nghiệp vụ cốt lõi cho "${e}".`,"Xây dựng giao diện trực quan gồm thao tác chính, tìm kiếm tức thì, thêm/sửa/xóa và xuất dữ liệu.","Đảm bảo lưu trữ cục bộ an toàn và chạy mượt trên các nền tảng đã chọn."];return{problemSummary:`Phân tích & xây dựng "${e}" (${a}) bám sát yêu cầu: ${n||e}.`,programmingDirection:r,modules:[{name:"Core Domain & Storage",owner:"AGENT-BE-12 Linh Trần",detail:`Xử lý nghiệp vụ "${e}" & lưu dữ liệu cục bộ`},{name:"Interactive UI",owner:"AGENT-UX-03 Quốc Anh",detail:"Giao diện chính, bộ lọc và thẻ trạng thái trực quan"},{name:"Platform Builders",owner:"AGENT-TL-05 Tuấn Kiệt",detail:"Đóng gói bản chạy Windows/Android/Web chuẩn phát hành"}],screens:c}}function ge(t,e){const n=[];return t.includes("android")&&n.push({platform:"android",stack:"Kotlin + Android SDK 35 + SharedPreferences/JSON",strategy:e==="calculator_dialer"?"Activity 2 tab (Máy tính + Quay số), dùng Intent.ACTION_DIAL gọi điện an toàn & lưu lịch sử cục bộ.":"Native Android Activity tốc độ cao, giao diện tối ưu cảm ứng và lưu trữ dữ liệu cục bộ."}),t.includes("windows")&&n.push({platform:"windows",stack:"C# .NET 10 WinForms Single-File (.EXE)",strategy:e==="calculator_dialer"?"WinForms TabControl (Máy tính bấm số + Bộ quay số & Danh bạ gọi nhanh) đóng gói 1 file .EXE.":"WinForms giao diện tối/sáng hiện đại, DataGridView/Controls thao tác nhanh và lưu JSON tại AppData."}),t.includes("web")&&n.push({platform:"web",stack:"HTML5 + CSS3 + ES Modules (Zero-Dependency)",strategy:"Ứng dụng Web phản hồi tức thì, chạy trực tiếp tại /preview/<slug>/ và lưu trạng thái trên LocalStorage."}),t.includes("ios")&&n.push({platform:"ios",stack:"SwiftUI Starter",strategy:"Khởi tạo cấu trúc SwiftUI WindowGroup đồng bộ tên gói và luồng màn hình chính."}),n}function D(t,e){return e.some(n=>t.includes(` ${n} `))}const me="AGENT-UX-03 Quốc Anh (UX/UI)";function Lt(t,e,n){const i=String(t||"").trim(),a=ct(i),s=a.replace(/ toi uu /g," "),c=e?.uiSpec||{},r={theme:c.theme||"dark",accentColor:c.accentColor||"#38bdf8",layoutMode:c.layoutMode||"standard",glassStyle:c.glassStyle||"none",hideHeader:!!c.hideHeader,hideTitle:!!c.hideTitle,hideSubtitle:!!c.hideSubtitle,customTitle:c.customTitle||"",customSubtitle:c.customSubtitle||"",radius:c.radius||"soft",keySize:Number(c.keySize)||18,appIcon:c.appIcon||"",screens:[...c.screens||[]],extraFeatures:[...c.extraFeatures||[]],extraControls:[...c.extraControls||[]]},l=[],o=new Set,d=g=>{l.push(g),o.add(me)};D(a,["tat kinh long","bo kinh long","giao dien phang","flat"])?(r.glassStyle="none",d("Tắt hiệu ứng Kính Lỏng, chuyển về giao diện phẳng tiêu chuẩn")):D(a,["kinh long","liquid glass","glassmorphism","hieu ung kinh","trong suot","frosted"])&&(r.glassStyle="liquid",r.radius==="square"&&(r.radius="soft"),d("Áp dụng phong cách Kính Lỏng (Liquid Glass: nền mờ đa tầng, viền sáng specular & độ tương phản cao)")),D(s,["sang","trang","light","white","nen sang","che do sang","giao dien sang"])?(r.theme="light",d("Chuyển giao diện sang chế độ Nền Sáng (Light Mode) độ tương phản cao")):D(s,["toi","dem","dark","black","nen toi","che do toi","ban dem","giao dien toi"])&&(r.theme="dark",d("Chuyển giao diện sang chế độ Nền Tối (Dark Mode)")),D(a,["xanh la","xanh luc","mau luc","green","emerald","xanh ngoc"])?(r.accentColor="#10b981",d("Đổi màu chủ đạo sang Xanh Ngọc / Emerald (#10b981)")):D(a,["mau do","nut do","do tuoi","red","mau do tuoi"])?(r.accentColor="#ef4444",d("Đổi màu chủ đạo sang Đỏ Nổi Bật (#ef4444)")):D(a,["hong","mau hong","pink","rose"])?(r.accentColor="#ec4899",d("Đổi màu chủ đạo sang Hồng (#ec4899)")):D(a,["vang","mau cam","gold","amber","orange","cam sang"])?(r.accentColor="#f59e0b",d("Đổi màu chủ đạo sang Vàng Cam (#f59e0b)")):D(a,["mau tim","tim than","purple","violet","indigo"])?(r.accentColor="#8b5cf6",d("Đổi màu chủ đạo sang Tím Công Nghệ (#8b5cf6)")):D(a,["xanh duong","xanh bien","xanh da troi","blue","cyan"])&&(r.accentColor="#38bdf8",d("Đổi màu chủ đạo sang Xanh Cyan (#38bdf8)"));const u=i.match(/#([0-9a-fA-F]{6})\b/);u&&(r.accentColor=`#${u[1].toLowerCase()}`,d(`Đặt màu nhấn theo mã màu ${r.accentColor}`)),D(a,["bo tron","bo goc tron","goc tron","tron hon","rounded","mem mai"])?(r.radius="round",d("Bo tròn góc nút, thẻ và ô nhập (phong cách mềm mại)")):D(a,["bo vua","bo mac dinh","goc mac dinh","bo mem vua"])?(r.radius="soft",d("Đặt bo góc mặc định (vừa phải)")):D(a,["goc vuong","vuong","sac canh","square","bo goc nho"])&&(r.radius="square",d("Chuyển sang góc vuông / bo nhỏ (phong cách sắc nét)"));const m=i.match(/(\d{2})\s*(px|pt)/i);if(m?(r.keySize=Math.max(14,Math.min(26,Number(m[1]))),d(`Đặt cỡ chữ phím ${r.keySize}px`)):D(a,["chu to","phim to","chu lon","phim lon","to hon","lon hon"])?(r.keySize=Math.min(26,r.keySize+2),d(`Tăng cỡ chữ phím lên ${r.keySize}px`)):D(a,["chu nho","phim nho","nho hon"])&&(r.keySize=Math.max(14,r.keySize-2),d(`Giảm cỡ chữ phím xuống ${r.keySize}px`)),D(a,["gon","gon gang","compact","toi gian","nho gon"])?(r.layoutMode="compact",d("Thu gọn khoảng cách & bố cục màn hình theo hướng tối giản")):D(a,["rong","rong rai","wide","nhieu cot","dashboard"])&&(r.layoutMode="expanded",d("Mở rộng bố cục đa cột & tăng diện tích hiển thị thông tin")),D(a,["goi nhanh","danh ba","contact","sos","hotline","speed dial"])){const g="Danh bạ Gọi nhanh 1 chạm (VIP / Khẩn cấp)";r.extraFeatures.includes(g)||r.extraFeatures.push(g),r.extraControls.some(p=>p.id==="quick-call-bar")||r.extraControls.push({id:"quick-call-bar",label:"📞 Gọi nhanh Hotline / VIP",action:"quick_call"}),l.push("Bổ sung thanh Gọi nhanh 1 chạm & danh bạ khẩn cấp"),o.add("AGENT-ARC-04 Huy Hoàng (Kiến trúc)")}if(D(a,["lich su","history","thong ke","bao cao","report","xuat","export","tim kiem","search"])){const g="Thanh Tìm kiếm, Thống kê & Xuất dữ liệu nhanh";r.extraFeatures.includes(g)||r.extraFeatures.push(g),r.extraControls.some(p=>p.id==="quick-export-bar")||r.extraControls.push({id:"quick-export-bar",label:"📊 Thống kê & Xuất Log nhanh",action:"export_log"}),l.push("Bổ sung cụm Tìm kiếm, Thống kê & Xuất báo cáo nhanh"),o.add("AGENT-BE-12 Linh Trần (Backend/Core)")}if(D(a,["hien tieu de","hien header","hien dong chu","bat tieu de"]))r.hideHeader=!1,r.hideTitle=!1,r.hideSubtitle=!1,d("Hiển thị lại phần tiêu đề đầu trang");else if(D(a,["bo","an","xoa","hide","remove"])&&D(a,["dong chu","tieu de","header","thiet ke","quoc anh","phu de","ten app","chip","nut thua"])){const g=D(a,["thiet ke","quoc anh","phu de","android","windows","dong duoi"]),p=D(a,["tieu de","ten app","header","smartcalc"])||!g;D(a,["header","ca hai","tat ca"])||g&&p?(r.hideHeader=!0,d("Đã ẩn dòng chữ tiêu đề & thiết kế ở đầu ứng dụng")):g?(r.hideSubtitle=!0,d("Đã ẩn dòng phụ đề Thiết kế / Nền tảng")):p&&(r.hideTitle=!0,d("Đã ẩn tiêu đề tên ứng dụng")),r.extraControls=r.extraControls.filter(x=>x.action!=="custom_note"),r.extraFeatures=[]}if(i&&l.length===0){const g=i.length>160?`${i.slice(0,157)}…`:i;l.push(`Đã ghi nhận chỉ thị (${g}) — không tự chèn chữ thừa lên giao diện.`),o.add("AGENT-ARC-04 Huy Hoàng (Kiến trúc)")}return n.includes("android")&&o.add("AGENT-AND-10 Phúc Thịnh (Android)"),n.includes("windows")&&o.add("AGENT-WIN-11 Bảo Long (Windows)"),{uiSpec:r,changesApplied:l,revisedByAgents:Array.from(o)}}function At(t,e,n=["android","windows"]){return Lt(t,e,n)}async function be({name:t,description:e="",platforms:n=["windows","android"],warrantyMonths:i=24,revisionNote:a="",previousBlueprint:s=null,geminiApiKey:c="",providerConfig:r=null}={}){const l=String(t||"MRT Smart App").trim(),o=String(e||l).trim(),d=Array.isArray(n)&&n.length>0?n:["windows","android"],u=kt(l,o),m=he(u.domain,l,o,d),g=new Date().toISOString();let p=null,x=null;const w=String(r?.provider||"gemini").toLowerCase(),v=String(r?.model||"").trim(),f=String(r?.apiKey||c||Ct.GEMINI_API_KEY||"").trim();if(f)try{const C=new AbortController,G=setTimeout(()=>C.abort(),9e3),U=["Bạn là AI Kiến trúc sư phần mềm của MRT SOFT HUB. Hãy phân tích yêu cầu và đưa hướng lập trình tiếng Việt ngắn gọn, cụ thể.",`Tên phần mềm: ${l}`,`Domain nhận diện: ${u.domainLabel}`,`Nền tảng: ${d.join(", ")}`,`Mô tả: ${o}`,a?`Yêu cầu chỉnh sửa từ người dùng: ${a}`:"","Trả về JSON nghiêm ngặt:",'{"problemSummary":"...","programmingDirection":["bước 1","bước 2","bước 3","bước 4"],"screens":["màn hình 1","màn hình 2"]}'].filter(Boolean).join(`
`);if(w==="openai"||w==="openrouter"||w==="deepseek"){const O=w==="openai"?"https://api.openai.com/v1":w==="deepseek"?"https://api.deepseek.com/v1":"https://openrouter.ai/api/v1",et=String(r?.baseUrl||O).replace(/\/+$/,""),nt=await fetch(`${et}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${f}`},signal:C.signal,body:JSON.stringify({model:v||(w==="openai"?"gpt-5-mini":"deepseek-v4.1-flash"),messages:[{role:"user",content:U}],temperature:.25})});if(clearTimeout(G),nt.ok){const it=((await nt.json())?.choices?.[0]?.message?.content||"").match(/\{[\s\S]*\}/);it&&(p=JSON.parse(it[0]))}}else if(w==="anthropic"){const O=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":f,"anthropic-version":"2023-06-01"},signal:C.signal,body:JSON.stringify({model:v||"claude-sonnet-4-5-20250929",max_tokens:1024,messages:[{role:"user",content:U}]})});if(clearTimeout(G),O.ok){const X=((await O.json())?.content||[]).map(Z=>Z.text||"").join("").match(/\{[\s\S]*\}/);X&&(p=JSON.parse(X[0]))}}else{const O=v||"gemini-2.5-flash",et=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(O)}:generateContent?key=${encodeURIComponent(f)}`,{method:"POST",headers:{"Content-Type":"application/json"},signal:C.signal,body:JSON.stringify({contents:[{parts:[{text:U}]}],generationConfig:{responseMimeType:"application/json",temperature:.25}})});if(clearTimeout(G),et.ok){const X=(await et.json())?.candidates?.[0]?.content?.parts?.[0]?.text||"";p=JSON.parse(X)}else if(et.status===429){const nt=["gemini-4-hydrogen","gemini-3.8-flash","gemini-3.5-flash-lite"].filter(Z=>Z!==O);let X="offline-blueprint";for(const Z of nt){const it=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(Z)}:generateContent?key=${encodeURIComponent(f)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:U}]}],generationConfig:{responseMimeType:"application/json",temperature:.25}})}).catch(()=>null);if(it?.ok){const $t=(await it.json().catch(()=>({})))?.candidates?.[0]?.content?.parts?.[0]?.text||"";try{p=JSON.parse($t),X=Z;break}catch{}}}x={switchedFrom:O,switchedTo:X,reason:"Hết hạn mức (429)"}}}}catch{p=null}const k=Tt(l,o),A=k.flags;let S=Array.isArray(p?.screens)&&p.screens.length>0?p.screens.map(C=>String(C||"").trim()).filter(Boolean).slice(0,6):[...m.screens],P=Array.isArray(p?.programmingDirection)&&p.programmingDirection.length>0?p.programmingDirection.map(C=>String(C||"").trim()).filter(Boolean).slice(0,6):[...m.programmingDirection];const _=[];u.domain==="calculator_dialer"&&(S=[],A.calculator&&S.push("Máy tính cơ bản (+ − × ÷ %)"),A.dialer&&S.push("Bàn phím quay số & Gọi điện"),A.contacts&&S.push("Danh bạ (xem & gọi 1 chạm)"),A.customizable&&S.push("Tùy chỉnh giao diện (chủ đề, màu nhấn, cỡ chữ)"),(A.history||S.length<3)&&S.push("Lịch sử phép tính & cuộc gọi")),A.contacts&&(P.push("Danh bạ: lưu danh sách liên hệ (tên, số) cục bộ JSON/SharedPreferences; chạm vào liên hệ để điền số và gọi 1 chạm; Android dùng Intent ACTION_DIAL (không bắt buộc quyền READ_CONTACTS)."),_.push({name:"Contacts Book",owner:"AGENT-BE-12 Linh Trần",detail:"Danh bạ liên hệ, tìm theo tên/số, gọi 1 chạm"}),u.domain!=="calculator_dialer"&&!S.some(C=>/danh ba/i.test(Q(C)))&&S.push("Danh bạ")),A.customizable&&(P.push("Giao diện tùy chỉnh: module ThemeSettings (Tối/Sáng, màu nhấn, cỡ chữ) lưu SharedPreferences/JSON và áp dụng ngay khi bấm, không cần khởi động lại."),_.push({name:"Theme & Customization",owner:"AGENT-UX-03 Quốc Anh",detail:"Chủ đề Tối/Sáng, màu nhấn, cỡ chữ, lưu cấu hình"}),u.domain!=="calculator_dialer"&&!S.some(C=>/tuy chinh/i.test(Q(C)))&&S.push("Tùy chỉnh giao diện")),P.unshift(`Yêu cầu gốc cần bám sát: "${o.slice(0,160)}" — nhận diện: ${u.domainLabel}.`),P=P.slice(0,9);const $=k.matched.map(C=>{const G=S.find(U=>{const O=Q(U);return C.id==="contacts"&&/danh ba/.test(O)||C.id==="customizable"&&/tuy chinh/.test(O)||C.id==="dialer"&&/quay so/.test(O)||C.id==="calculator"&&/may tinh/.test(O)||C.id==="history"&&/lich su/.test(O)});return{id:C.id,label:C.label,screen:G||S[0]||"Tích hợp trong màn hình chính"}});$.length===0&&St(l,o).forEach((G,U)=>{$.push({id:`clause-${U+1}`,label:G,screen:S[U%Math.max(1,S.length)]||"Màn hình chính"})});let y=s?.uiSpec?{...s.uiSpec,screens:s.uiSpec.screens?.length?s.uiSpec.screens:S}:{theme:"dark",accentColor:"#38bdf8",layoutMode:"standard",screens:S,extraFeatures:[],extraControls:[]};if(!s&&!a&&o){const C=Q(o);/(giao dien sang|nen trang|light mode|mau sang)/.test(C)&&(y.theme="light"),/(xanh la|emerald|xanh ngoc)/.test(C)?y.accentColor="#10b981":/(vang|gold|amber)/.test(C)&&(y.accentColor="#f59e0b")}const H=Number(s?.revisionNumber)||0,j=a?H+1:Math.max(1,H||1);let W="Khởi tạo phân tích & hướng lập trình ban đầu",V=["AGENT-ARC-04 Huy Hoàng (Solution Architect)","AGENT-BA-02 Minh Thư (Business Analyst)","AGENT-UX-03 Quốc Anh (UX/UI)"];const E=[...P];if(a){const C=Lt(a,{uiSpec:y},d);y=C.uiSpec,W=C.changesApplied.join(" • "),V=C.revisedByAgents;for(const G of C.changesApplied)E.includes(G)||E.push(`[Chỉnh sửa #${j}] ${G}`)}else if(!s&&o){const C=Q(o);/(giao dien sang|nen trang|light mode|nen sang)/.test(C)&&(y.theme="light"),/(xanh la|emerald)/.test(C)?y.accentColor="#10b981":/(vang|gold|amber)/.test(C)&&(y.accentColor="#f59e0b")}else if(!s&&o){const C=Q(o);/(giao dien sang|nen trang|light mode|mau sang)/.test(C)&&(y.theme="light"),/(xanh la|emerald|xanh ngoc)/.test(C)?y.accentColor="#10b981":/(vang|gold|amber)/.test(C)?y.accentColor="#f59e0b":/(do|red)/.test(C)&&(y.accentColor="#ef4444")}const z=[...Array.isArray(s?.revisionHistory)?s.revisionHistory:[],{revision:j,at:g,note:a||"Phân tích yêu cầu gốc",summary:W,agents:V}],B=typeof p?.problemSummary=="string"&&p.problemSummary.trim()||m.problemSummary;return{analyzedAt:g,aiQuotaEvent:x,analystAgent:{code:"AGENT-BA-02",name:"Minh Thư",role:"Business Analyst & AI Phân Tích"},architectAgent:{code:"AGENT-ARC-04",name:"Huy Hoàng",role:"Solution Architect AI"},uxAgent:{code:"AGENT-UX-03",name:"Quốc Anh",role:"UX/UI Designer AI"},collaborators:["AGENT-ARC-04 Huy Hoàng (Solution Architect)","AGENT-UX-03 Quốc Anh (UX/UI Prototype)","AGENT-TL-05 Tuấn Kiệt (Tech Lead)"],domain:u.domain,domainLabel:u.domainLabel,problemSummary:B,summary:B,theme:y.theme,accentColor:y.accentColor,uiScreens:y.screens,programmingDirection:E,platformPlans:ge(d,u.domain),modules:[...m.modules,..._],requirementFlags:A,requirementTrace:$,uiSpec:y,warrantyMonths:Number(i)||24,handoffPlan:[{step:1,from:"Leader MRT",to:"AGENT-BA-02 Minh Thư & Huy Hoàng",action:"Phân tích yêu cầu & chốt hướng code"},{step:2,from:"AGENT-UX-03 Quốc Anh",to:"Đội Xây dựng",action:"Bàn giao giao diện mẫu & khung mã nguồn"},{step:3,from:"Đội Xây dựng",to:"AGENT-QA-13 Khang Đỗ & Sếp",action:"Biên dịch & hiển thị giao diện kiểm thử"},{step:4,from:"Leader MRT",to:"Phòng Code & Antigravity IDE",action:"Tổng hợp giao diện + code sau nghiệm thu"}],revisionNumber:j,revision:j,revisionSummary:W,revisedByAgents:V,revisionHistory:z}}async function at(t={}){return be({...t,previousBlueprint:t.previousBlueprint||t.previousPlan||null})}function rt(t){return`using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace ${t.safeId};
`}function ot(t){return`
    private static readonly Color BgDark = Color.FromArgb(11, 17, 32);
    private static readonly Color CardDark = Color.FromArgb(17, 28, 51);
    private static readonly Color SubDark = Color.FromArgb(24, 38, 68);
    private static readonly Color AccentCyan = Color.FromArgb(56, 189, 248);
    private static readonly Color AccentGreen = Color.FromArgb(16, 185, 129);
    private static readonly Color AccentAmber = Color.FromArgb(245, 158, 11);
    private static readonly Color AccentRed = Color.FromArgb(239, 68, 68);
    private static readonly Color TextMain = Color.FromArgb(248, 250, 252);
    private static readonly Color TextMuted = Color.FromArgb(148, 163, 184);

    private readonly string _dataDir = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
        "${t.safeId}");

    private string DataFile(string name)
    {
        Directory.CreateDirectory(_dataDir);
        return Path.Combine(_dataDir, name);
    }

    private Button MakeBtn(string text, Color bg, int w = 180, int h = 36)
    {
        var b = new Button
        {
            Text = text,
            Size = new Size(w, h),
            BackColor = bg,
            ForeColor = Color.White,
            FlatStyle = FlatStyle.Flat,
            Font = new Font("Segoe UI", 9.5F, FontStyle.Bold),
            Cursor = Cursors.Hand
        };
        b.FlatAppearance.BorderSize = 0;
        return b;
    }

    private void StyleGrid(DataGridView g)
    {
        g.BackgroundColor = CardDark;
        g.BorderStyle = BorderStyle.None;
        g.GridColor = Color.FromArgb(40, 56, 86);
        g.EnableHeadersVisualStyles = false;
        g.ColumnHeadersDefaultCellStyle.BackColor = SubDark;
        g.ColumnHeadersDefaultCellStyle.ForeColor = AccentCyan;
        g.ColumnHeadersDefaultCellStyle.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        g.ColumnHeadersHeight = 34;
        g.DefaultCellStyle.BackColor = CardDark;
        g.DefaultCellStyle.ForeColor = TextMain;
        g.DefaultCellStyle.SelectionBackColor = Color.FromArgb(14, 116, 144);
        g.DefaultCellStyle.SelectionForeColor = Color.White;
        g.RowTemplate.Height = 30;
        g.AllowUserToAddRows = false;
        g.ReadOnly = true;
        g.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
        g.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill;
    }

    private void OpenSystemUri(string uri)
    {
        try
        {
            Process.Start(new ProcessStartInfo { FileName = uri, UseShellExecute = true });
        }
        catch (Exception ex)
        {
            MessageBox.Show("Không thể mở liên kết: " + ex.Message, "${N(t.name)}", MessageBoxButtons.OK, MessageBoxIcon.Warning);
        }
    }

    private Panel BuildHeaderBar(string subtitleText, out Label clockLbl)
    {
        var header = new Panel { Dock = DockStyle.Top, Height = 72, BackColor = Color.FromArgb(9, 14, 27), Padding = new Padding(18, 10, 18, 8) };
        var title = new Label
        {
            Text = "${N(t.name)}",
            Font = new Font("Segoe UI", 15F, FontStyle.Bold),
            ForeColor = AccentCyan,
            AutoSize = true,
            Location = new Point(18, 10)
        };
        var sub = new Label
        {
            Text = subtitleText,
            Font = new Font("Segoe UI", 9F),
            ForeColor = TextMuted,
            AutoSize = true,
            Location = new Point(20, 41)
        };
        clockLbl = new Label
        {
            Text = DateTime.Now.ToString("HH:mm:ss"),
            Font = new Font("Consolas", 13F, FontStyle.Bold),
            ForeColor = AccentGreen,
            AutoSize = true,
            Anchor = AnchorStyles.Top | AnchorStyles.Right,
            Location = new Point(840, 22)
        };
        header.Controls.AddRange(new Control[] { title, sub, clockLbl });
        return header;
    }
`}function ve(t){const e=`com.mrtsofthub.${t.pkgSlug}`,n=t.guideSteps.map(i=>`"${N(i)}"`).join(", ");return`${rt(t)}
public class SavedLocation
{
    public string Name { get; set; } = "";
    public double Lat { get; set; }
    public double Lng { get; set; }
    public double Alt { get; set; } = 15.0;
}

public class MainForm : Form
{
${ot(t)}
    private readonly Label _clockLabel;
    private readonly Label _statusLabel;
    private readonly TextBox _txtLat;
    private readonly TextBox _txtLng;
    private readonly TextBox _txtAlt;
    private readonly TextBox _txtLabel;
    private readonly CheckBox _chkDrift;
    private readonly Button _btnMockToggle;
    private readonly Panel _mapCanvas;
    private readonly DataGridView _gridSaved;
    private readonly TextBox _adbLog;
    private readonly System.Windows.Forms.Timer _mockTimer;
    private readonly Random _rng = new();
    private List<SavedLocation> _saved = new();
    private bool _mockActive = false;
    private double _curLat = 21.028511;
    private double _curLng = 105.804817;
    private double _curAlt = 12.0;

    public MainForm()
    {
        Text = "${N(t.name)} — GPS Mock & Settings Hub";
        Size = new Size(980, 670);
        MinimumSize = new Size(840, 560);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = BgDark;
        ForeColor = TextMain;
        Font = new Font("Segoe UI", 9.5F);

        var header = BuildHeaderBar("GPS Mock Controller • Hướng dẫn thiết lập • Cài đặt hệ thống & ADB • Bảo hành ${t.warrantyMonths} tháng", out _clockLabel);
        var tabs = new TabControl { Dock = DockStyle.Fill };

        // Tab 1: Interactive Mock Radar + Presets + Coordinates
        var tabMock = new TabPage("📍 Giả lập GPS") { BackColor = BgDark, Padding = new Padding(12) };
        var split1 = new SplitContainer { Dock = DockStyle.Fill, SplitterDistance = 470, FixedPanel = FixedPanel.None };

        _mapCanvas = new Panel { Dock = DockStyle.Fill, BackColor = Color.FromArgb(10, 22, 42), Cursor = Cursors.Cross };
        _mapCanvas.Paint += MapCanvas_Paint;
        _mapCanvas.MouseClick += MapCanvas_MouseClick;
        split1.Panel1.Controls.Add(_mapCanvas);

        var ctrlPanel = new Panel { Dock = DockStyle.Fill, BackColor = CardDark, Padding = new Padding(14), AutoScroll = true };
        var lblForm = new Label { Text = "ĐIỀU KHIỂN TỌA ĐỘ GPS", Font = new Font("Segoe UI", 10.5F, FontStyle.Bold), ForeColor = AccentCyan, Location = new Point(14, 12), AutoSize = true };
        var lblPresets = new Label { Text = "Chọn nhanh vị trí mẫu:", ForeColor = TextMuted, Location = new Point(14, 42), AutoSize = true };

        var flowPresets = new FlowLayoutPanel { Location = new Point(14, 64), Size = new Size(430, 74) };
        var presets = new (string Name, double Lat, double Lng)[]
        {
            ("Hà Nội", 21.028511, 105.804817),
            ("TP.HCM", 10.776889, 106.700806),
            ("Đà Nẵng", 16.054407, 108.202167),
            ("Nha Trang", 12.238791, 109.196749),
            ("Singapore", 1.352083, 103.819836),
            ("Tokyo", 35.676192, 139.650311),
            ("London", 51.507351, -0.127758),
            ("New York", 40.712776, -74.005974),
        };
        foreach (var p in presets)
        {
            var pb = MakeBtn(p.Name, SubDark, 96, 30);
            pb.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
            pb.Click += (_, _) => ApplyCoords(p.Lat, p.Lng, _curAlt, p.Name);
            flowPresets.Controls.Add(pb);
        }

        _txtLabel = new TextBox { Location = new Point(14, 172), Width = 420, BackColor = SubDark, ForeColor = TextMain, Text = "Hà Nội — Trung tâm" };
        var lLbl = new Label { Text = "Tên địa điểm:", ForeColor = TextMuted, Location = new Point(14, 150), AutoSize = true };

        var lLat = new Label { Text = "Vĩ độ (Latitude):", ForeColor = TextMuted, Location = new Point(14, 206), AutoSize = true };
        _txtLat = new TextBox { Location = new Point(14, 226), Width = 132, BackColor = SubDark, ForeColor = TextMain, Text = _curLat.ToString("F6", CultureInfo.InvariantCulture) };

        var lLng = new Label { Text = "Kinh độ (Longitude):", ForeColor = TextMuted, Location = new Point(158, 206), AutoSize = true };
        _txtLng = new TextBox { Location = new Point(158, 226), Width = 132, BackColor = SubDark, ForeColor = TextMain, Text = _curLng.ToString("F6", CultureInfo.InvariantCulture) };

        var lAlt = new Label { Text = "Độ cao (m):", ForeColor = TextMuted, Location = new Point(302, 206), AutoSize = true };
        _txtAlt = new TextBox { Location = new Point(302, 226), Width = 132, BackColor = SubDark, ForeColor = TextMain, Text = "12.0" };

        _chkDrift = new CheckBox { Text = "Mô phỏng di chuyển nhẹ tự nhiên (Drift GPS)", ForeColor = TextMain, Location = new Point(14, 264), AutoSize = true, Checked = true };

        _btnMockToggle = MakeBtn("▶ Bắt đầu Giả lập GPS", AccentGreen, 205, 40);
        _btnMockToggle.Location = new Point(14, 298);
        _btnMockToggle.Click += (_, _) => ToggleMock();

        var btnMaps = MakeBtn("🗺 Mở Google Maps", Color.FromArgb(2, 132, 199), 205, 40);
        btnMaps.Location = new Point(229, 298);
        btnMaps.Click += (_, _) =>
        {
            if (ReadInputs()) OpenSystemUri(string.Format(CultureInfo.InvariantCulture, "https://www.google.com/maps?q={0:F6},{1:F6}", _curLat, _curLng));
        };

        var btnSave = MakeBtn("💾 Lưu tọa độ yêu thích", AccentAmber, 205, 36);
        btnSave.Location = new Point(14, 348);
        btnSave.Click += (_, _) => SaveCurrentCoord();

        var btnPushAdb = MakeBtn("📱 Đẩy Mock tới Android", Color.FromArgb(99, 102, 241), 205, 36);
        btnPushAdb.Location = new Point(229, 348);
        btnPushAdb.Click += async (_, _) => await PushCoordToAndroidAsync();

        _statusLabel = new Label
        {
            Text = "Trạng thái: Sẵn sàng — chọn điểm trên bản đồ radar hoặc nhập tọa độ.",
            ForeColor = Color.FromArgb(110, 231, 183),
            Location = new Point(14, 400),
            Size = new Size(424, 56),
            Font = new Font("Segoe UI", 9.5F, FontStyle.Bold)
        };

        ctrlPanel.Controls.AddRange(new Control[] { lblForm, lblPresets, flowPresets, lLbl, _txtLabel, lLat, _txtLat, lLng, _txtLng, lAlt, _txtAlt, _chkDrift, _btnMockToggle, btnMaps, btnSave, btnPushAdb, _statusLabel });
        split1.Panel2.Controls.Add(ctrlPanel);
        tabMock.Controls.Add(split1);

        // Tab 2: Guide & Real Windows / Android Settings Links
        var tabGuide = new TabPage("⚙ Hướng dẫn & Cài đặt") { BackColor = BgDark, Padding = new Padding(14) };
        var guideCard = new Panel { Dock = DockStyle.Top, Height = 205, BackColor = CardDark, Padding = new Padding(14) };
        var guideTitle = new Label { Text = "HƯỚNG DẪN THIẾT LẬP GIẢ LẬP VỊ TRÍ (MOCK LOCATION)", Font = new Font("Segoe UI", 10.5F, FontStyle.Bold), ForeColor = AccentCyan, Location = new Point(14, 12), AutoSize = true };
        var guideList = new ListBox
        {
            Location = new Point(14, 40),
            Size = new Size(905, 148),
            Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right,
            BackColor = SubDark,
            ForeColor = TextMain,
            BorderStyle = BorderStyle.None,
            Font = new Font("Segoe UI", 10F),
            ItemHeight = 28
        };
        guideList.Items.AddRange(new object[] { ${n} });
        guideCard.Controls.AddRange(new Control[] { guideTitle, guideList });

        var settingsBar = new FlowLayoutPanel { Dock = DockStyle.Top, Height = 96, Padding = new Padding(0, 10, 0, 6) };
        var bWinLoc = MakeBtn("📍 Cài đặt Vị trí Windows", Color.FromArgb(14, 165, 233), 210, 38);
        bWinLoc.Click += (_, _) => OpenSystemUri("ms-settings:privacy-location");
        var bWinDev = MakeBtn("⚙ Chế độ Nhà phát triển Win", Color.FromArgb(79, 70, 229), 220, 38);
        bWinDev.Click += (_, _) => OpenSystemUri("ms-settings:developers");
        var bAdbCheck = MakeBtn("📱 Kiểm tra Android (ADB)", AccentGreen, 210, 38);
        bAdbCheck.Click += async (_, _) => await RunAdbAsync("devices");
        var bAdbDev = MakeBtn("🔧 Mở Dev Options Android", AccentAmber, 220, 38);
        bAdbDev.Click += async (_, _) => await RunAdbAsync("shell am start -a android.settings.APPLICATION_DEVELOPMENT_SETTINGS");
        var bAdbLoc = MakeBtn("📡 Mở Cài đặt GPS Android", Color.FromArgb(20, 184, 166), 210, 38);
        bAdbLoc.Click += async (_, _) => await RunAdbAsync("shell am start -a android.settings.LOCATION_SOURCE_SETTINGS");
        var bAdbAllow = MakeBtn("✅ Cấp Mock Location (ADB)", Color.FromArgb(217, 119, 6), 220, 38);
        bAdbAllow.Click += async (_, _) => await RunAdbAsync("shell appops set ${e} android:mock_location allow");
        settingsBar.Controls.AddRange(new Control[] { bWinLoc, bWinDev, bAdbCheck, bAdbDev, bAdbLoc, bAdbAllow });

        _adbLog = new TextBox
        {
            Dock = DockStyle.Fill,
            Multiline = true,
            ReadOnly = true,
            ScrollBars = ScrollBars.Vertical,
            BackColor = Color.FromArgb(6, 10, 20),
            ForeColor = Color.FromArgb(134, 239, 172),
            Font = new Font("Consolas", 9.5F),
            Text = "[HỆ THỐNG] Sẵn sàng mở Cài đặt Windows hoặc kết nối điện thoại Android qua ADB."
        };
        tabGuide.Controls.AddRange(new Control[] { _adbLog, settingsBar, guideCard });

        // Tab 3: Saved Bookmarks & GPX/CSV Export
        var tabSaved = new TabPage("💾 Tọa độ đã lưu & GPX") { BackColor = BgDark, Padding = new Padding(12) };
        _gridSaved = new DataGridView { Dock = DockStyle.Fill };
        StyleGrid(_gridSaved);
        var savedActions = new FlowLayoutPanel { Dock = DockStyle.Bottom, Height = 52, Padding = new Padding(0, 8, 0, 0) };
        var bApplyRow = MakeBtn("▶ Áp dụng tọa độ đang chọn", AccentGreen, 220, 36);
        bApplyRow.Click += (_, _) => ApplySelectedSaved(tabs);
        var bDelRow = MakeBtn("🗑 Xóa dòng", AccentRed, 130, 36);
        bDelRow.Click += (_, _) => DeleteSelectedSaved();
        var bExpGpx = MakeBtn("⬇ Xuất file .GPX", Color.FromArgb(14, 165, 233), 160, 36);
        bExpGpx.Click += (_, _) => ExportLocationsGpx();
        var bOpenData = MakeBtn("📂 Mở thư mục dữ liệu", SubDark, 185, 36);
        bOpenData.Click += (_, _) => OpenSystemUri(_dataDir);
        savedActions.Controls.AddRange(new Control[] { bApplyRow, bDelRow, bExpGpx, bOpenData });
        tabSaved.Controls.AddRange(new Control[] { _gridSaved, savedActions });

        tabs.TabPages.AddRange(new[] { tabMock, tabGuide, tabSaved });
        Controls.AddRange(new Control[] { tabs, header });

        LoadLocations();
        RefreshGrid();

        var clockTimer = new System.Windows.Forms.Timer { Interval = 1000 };
        clockTimer.Tick += (_, _) => _clockLabel.Text = DateTime.Now.ToString("HH:mm:ss");
        clockTimer.Start();

        _mockTimer = new System.Windows.Forms.Timer { Interval = 1200 };
        _mockTimer.Tick += (_, _) => TickMock();
    }

    private void MapCanvas_Paint(object? sender, PaintEventArgs e)
    {
        var g = e.Graphics;
        g.SmoothingMode = SmoothingMode.AntiAlias;
        int w = _mapCanvas.Width, h = _mapCanvas.Height;
        using var gridPen = new Pen(Color.FromArgb(30, 56, 189, 248), 1);
        for (int x = 0; x < w; x += Math.Max(28, w / 10)) g.DrawLine(gridPen, x, 0, x, h);
        for (int y = 0; y < h; y += Math.Max(28, h / 8)) g.DrawLine(gridPen, 0, y, w, y);

        float px = (float)(((_curLng + 180.0) / 360.0) * w);
        float py = (float)(((90.0 - _curLat) / 180.0) * h);
        px = Math.Clamp(px, 12, w - 12);
        py = Math.Clamp(py, 12, h - 12);

        using var ringPen = new Pen(_mockActive ? AccentGreen : AccentCyan, 2);
        g.DrawEllipse(ringPen, px - 22, py - 22, 44, 44);
        g.DrawEllipse(ringPen, px - 10, py - 10, 20, 20);
        using var dotBrush = new SolidBrush(_mockActive ? AccentGreen : AccentAmber);
        g.FillEllipse(dotBrush, px - 5, py - 5, 10, 10);

        var badge = string.Format(CultureInfo.InvariantCulture, "LAT {0:F6}  |  LNG {1:F6}  |  {2}",
            _curLat, _curLng, _mockActive ? "MOCKING LIVE" : "STANDBY");
        using var textBrush = new SolidBrush(TextMain);
        using var bgBrush = new SolidBrush(Color.FromArgb(190, 11, 17, 32));
        g.FillRectangle(bgBrush, 10, 10, Math.Min(w - 20, 390), 28);
        g.DrawString(badge, new Font("Consolas", 9.5F, FontStyle.Bold), textBrush, 16, 16);
        g.DrawString("Bấm bất kỳ đâu trên radar để chọn tọa độ mới", new Font("Segoe UI", 8.5F), new SolidBrush(TextMuted), 12, h - 24);
    }

    private void MapCanvas_MouseClick(object? sender, MouseEventArgs e)
    {
        double lng = ((double)e.X / Math.Max(1, _mapCanvas.Width)) * 360.0 - 180.0;
        double lat = 90.0 - ((double)e.Y / Math.Max(1, _mapCanvas.Height)) * 180.0;
        ApplyCoords(Math.Clamp(lat, -85.0, 85.0), Math.Clamp(lng, -180.0, 180.0), _curAlt, "Tọa độ chọn trên Radar");
    }

    private void ApplyCoords(double lat, double lng, double alt, string label)
    {
        _curLat = lat;
        _curLng = lng;
        _curAlt = alt;
        _txtLat.Text = lat.ToString("F6", CultureInfo.InvariantCulture);
        _txtLng.Text = lng.ToString("F6", CultureInfo.InvariantCulture);
        _txtAlt.Text = alt.ToString("F1", CultureInfo.InvariantCulture);
        if (!string.IsNullOrWhiteSpace(label)) _txtLabel.Text = label;
        _statusLabel.Text = string.Format(CultureInfo.InvariantCulture, "Đã chọn: {0} ({1:F6}, {2:F6})", _txtLabel.Text, _curLat, _curLng);
        _mapCanvas.Invalidate();
    }

    private bool ReadInputs()
    {
        var sLat = _txtLat.Text.Trim().Replace(',', '.');
        var sLng = _txtLng.Text.Trim().Replace(',', '.');
        var sAlt = _txtAlt.Text.Trim().Replace(',', '.');
        if (!double.TryParse(sLat, NumberStyles.Any, CultureInfo.InvariantCulture, out double lat) || lat < -90 || lat > 90 ||
            !double.TryParse(sLng, NumberStyles.Any, CultureInfo.InvariantCulture, out double lng) || lng < -180 || lng > 180)
        {
            MessageBox.Show("Vui lòng nhập Latitude [-90..90] và Longitude [-180..180] hợp lệ.", "${N(t.name)}");
            return false;
        }
        double.TryParse(sAlt, NumberStyles.Any, CultureInfo.InvariantCulture, out double alt);
        _curLat = lat;
        _curLng = lng;
        _curAlt = alt;
        _mapCanvas.Invalidate();
        return true;
    }

    private void ToggleMock()
    {
        if (!_mockActive)
        {
            if (!ReadInputs()) return;
            _mockActive = true;
            _btnMockToggle.Text = "■ Dừng Giả lập GPS";
            _btnMockToggle.BackColor = AccentRed;
            _mockTimer.Start();
            _statusLabel.Text = string.Format(CultureInfo.InvariantCulture, "ĐANG GIẢ LẬP LIVE: {0:F6}, {1:F6}", _curLat, _curLng);
        }
        else
        {
            _mockActive = false;
            _mockTimer.Stop();
            _btnMockToggle.Text = "▶ Bắt đầu Giả lập GPS";
            _btnMockToggle.BackColor = AccentGreen;
            _statusLabel.Text = "Đã dừng giả lập tọa độ.";
        }
        _mapCanvas.Invalidate();
    }

    private void TickMock()
    {
        if (_chkDrift.Checked)
        {
            _curLat += (_rng.NextDouble() - 0.5) * 0.00018;
            _curLng += (_rng.NextDouble() - 0.5) * 0.00018;
            _txtLat.Text = _curLat.ToString("F6", CultureInfo.InvariantCulture);
            _txtLng.Text = _curLng.ToString("F6", CultureInfo.InvariantCulture);
        }
        _statusLabel.Text = string.Format(CultureInfo.InvariantCulture, "LIVE MOCK • {0:HH:mm:ss} • Lat {1:F6}, Lng {2:F6}", DateTime.Now, _curLat, _curLng);
        _mapCanvas.Invalidate();
    }

    private async Task PushCoordToAndroidAsync()
    {
        if (!ReadInputs()) return;
        string cmd = string.Format(CultureInfo.InvariantCulture,
            "shell am broadcast -a com.mrtsofthub.MOCK_LOCATION --ef lat {0:F6} --ef lng {1:F6}", _curLat, _curLng);
        await RunAdbAsync(cmd);
    }

    private async Task RunAdbAsync(string args)
    {
        _adbLog.AppendText("\\r\\n> adb " + args + "\\r\\n");
        try
        {
            var psi = new ProcessStartInfo("adb", args)
            {
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                UseShellExecute = false,
                CreateNoWindow = true
            };
            using var proc = Process.Start(psi);
            if (proc == null) { _adbLog.AppendText("[LỖI] Không khởi chạy được adb.\\r\\n"); return; }
            string stdout = await proc.StandardOutput.ReadToEndAsync();
            string stderr = await proc.StandardError.ReadToEndAsync();
            await proc.WaitForExitAsync();
            _adbLog.AppendText((stdout + "\\r\\n" + stderr).Trim() + "\\r\\n");
        }
        catch (Exception ex)
        {
            _adbLog.AppendText("[ADB] Chưa thấy adb.exe trong PATH (" + ex.Message + "). Mở app APK trực tiếp trên Android hoặc cài Android Platform Tools.\\r\\n");
        }
    }

    private void LoadLocations()
    {
        var path = DataFile("locations.json");
        if (File.Exists(path))
        {
            try
            {
                var loaded = JsonSerializer.Deserialize<List<SavedLocation>>(File.ReadAllText(path));
                if (loaded != null && loaded.Count > 0) { _saved = loaded; return; }
            }
            catch { }
        }
        _saved = new List<SavedLocation>
        {
            new() { Name = "Hồ Hoàn Kiếm — Hà Nội", Lat = 21.028511, Lng = 105.852020, Alt = 12 },
            new() { Name = "Bến Thành — TP.HCM", Lat = 10.772110, Lng = 106.698278, Alt = 8 },
            new() { Name = "Cầu Rồng — Đà Nẵng", Lat = 16.061044, Lng = 108.227319, Alt = 6 },
        };
    }

    private void SaveLocationsFile() => File.WriteAllText(DataFile("locations.json"), JsonSerializer.Serialize(_saved, new JsonSerializerOptions { WriteIndented = true }));

    private void RefreshGrid()
    {
        _gridSaved.DataSource = null;
        _gridSaved.DataSource = _saved.Select(x => new { DiaDiem = x.Name, Latitude = x.Lat, Longitude = x.Lng, Altitude = x.Alt }).ToList();
    }

    private void SaveCurrentCoord()
    {
        if (!ReadInputs()) return;
        var label = string.IsNullOrWhiteSpace(_txtLabel.Text) ? "Vị trí " + (_saved.Count + 1) : _txtLabel.Text.Trim();
        _saved.Insert(0, new SavedLocation { Name = label, Lat = _curLat, Lng = _curLng, Alt = _curAlt });
        SaveLocationsFile();
        RefreshGrid();
        _statusLabel.Text = "Đã lưu tọa độ: " + label;
    }

    private void ApplySelectedSaved(TabControl tabs)
    {
        if (_gridSaved.SelectedRows.Count == 0) return;
        int idx = _gridSaved.SelectedRows[0].Index;
        if (idx >= 0 && idx < _saved.Count)
        {
            var item = _saved[idx];
            ApplyCoords(item.Lat, item.Lng, item.Alt, item.Name);
            tabs.SelectedIndex = 0;
        }
    }

    private void DeleteSelectedSaved()
    {
        if (_gridSaved.SelectedRows.Count == 0) return;
        int idx = _gridSaved.SelectedRows[0].Index;
        if (idx >= 0 && idx < _saved.Count)
        {
            _saved.RemoveAt(idx);
            SaveLocationsFile();
            RefreshGrid();
        }
    }

    private void ExportLocationsGpx()
    {
        var sb = new StringBuilder();
        sb.AppendLine("<?xml version=\\"1.0\\" encoding=\\"UTF-8\\"?>");
        sb.AppendLine("<gpx version=\\"1.1\\" creator=\\"MRT SOFT HUB\\">");
        foreach (var l in _saved)
        {
            sb.AppendFormat(CultureInfo.InvariantCulture, "  <wpt lat=\\"{0:F6}\\" lon=\\"{1:F6}\\"><name>{2}</name></wpt>\\n",
                l.Lat, l.Lng, System.Security.SecurityElement.Escape(l.Name));
        }
        sb.AppendLine("</gpx>");
        var outPath = DataFile("${t.slug}-locations.gpx");
        File.WriteAllText(outPath, sb.ToString(), Encoding.UTF8);
        MessageBox.Show("Đã xuất GPX tại:\\n" + outPath, "${N(t.name)}");
    }
}
`}function fe(t){return`${rt(t)}
public class ProductItem
{
    public string Code { get; set; } = "";
    public string Name { get; set; } = "";
    public decimal Price { get; set; }
    public int Stock { get; set; }
}

public class CartLine
{
    public string Code { get; set; } = "";
    public string Name { get; set; } = "";
    public decimal Price { get; set; }
    public int Qty { get; set; }
    public decimal Subtotal => Price * Qty;
}

public class OrderRecord
{
    public string OrderId { get; set; } = "";
    public string CreatedAt { get; set; } = "";
    public int ItemCount { get; set; }
    public decimal Total { get; set; }
}

public class MainForm : Form
{
${ot(t)}
    private readonly Label _clockLabel;
    private readonly DataGridView _gridCatalog;
    private readonly DataGridView _gridCart;
    private readonly DataGridView _gridOrders;
    private readonly TextBox _txtSearch;
    private readonly TextBox _txtNewName;
    private readonly TextBox _txtNewPrice;
    private readonly Label _lblCartTotal;
    private readonly Label _lblRevenue;
    private List<ProductItem> _catalog = new();
    private readonly List<CartLine> _cart = new();
    private List<OrderRecord> _orders = new();

    public MainForm()
    {
        Text = "${N(t.name)} — POS & Bán Hàng";
        Size = new Size(1020, 660);
        MinimumSize = new Size(860, 560);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = BgDark;
        ForeColor = TextMain;
        Font = new Font("Segoe UI", 9.5F);

        var header = BuildHeaderBar("Bán hàng đa kênh • Hóa đơn & Tồn kho • Bảo hành ${t.warrantyMonths} tháng", out _clockLabel);
        var tabs = new TabControl { Dock = DockStyle.Fill };

        var tabPos = new TabPage("🛒 Thu ngân & Hóa đơn") { BackColor = BgDark, Padding = new Padding(10) };
        var split = new SplitContainer { Dock = DockStyle.Fill, SplitterDistance = 520 };

        var leftTop = new Panel { Dock = DockStyle.Top, Height = 44, BackColor = BgDark };
        _txtSearch = new TextBox { Location = new Point(0, 8), Width = 300, BackColor = SubDark, ForeColor = TextMain, PlaceholderText = "Tìm tên hoặc mã sản phẩm..." };
        _txtSearch.TextChanged += (_, _) => RefreshCatalog();
        var bAddCart = MakeBtn("+ Thêm vào giỏ", AccentCyan, 150, 32);
        bAddCart.Location = new Point(310, 6);
        bAddCart.Click += (_, _) => AddSelectedToCart();
        leftTop.Controls.AddRange(new Control[] { _txtSearch, bAddCart });

        _gridCatalog = new DataGridView { Dock = DockStyle.Fill };
        StyleGrid(_gridCatalog);
        _gridCatalog.CellDoubleClick += (_, _) => AddSelectedToCart();
        split.Panel1.Controls.AddRange(new Control[] { _gridCatalog, leftTop });

        var rightBot = new Panel { Dock = DockStyle.Bottom, Height = 128, BackColor = CardDark, Padding = new Padding(12) };
        _lblCartTotal = new Label { Text = "Tổng thanh toán: 0 đ", Font = new Font("Segoe UI", 14F, FontStyle.Bold), ForeColor = AccentGreen, Location = new Point(12, 12), AutoSize = true };
        var bQtyPlus = MakeBtn("+1 SL", SubDark, 78, 34); bQtyPlus.Location = new Point(12, 54); bQtyPlus.Click += (_, _) => ChangeCartQty(1);
        var bQtyMinus = MakeBtn("-1 SL", SubDark, 78, 34); bQtyMinus.Location = new Point(98, 54); bQtyMinus.Click += (_, _) => ChangeCartQty(-1);
        var bClearCart = MakeBtn("Xóa giỏ", AccentRed, 92, 34); bClearCart.Location = new Point(184, 54); bClearCart.Click += (_, _) => { _cart.Clear(); RefreshCart(); };
        var bCheckout = MakeBtn("💳 THANH TOÁN", AccentGreen, 175, 42); bCheckout.Location = new Point(286, 50); bCheckout.Click += (_, _) => CheckoutCart();
        rightBot.Controls.AddRange(new Control[] { _lblCartTotal, bQtyPlus, bQtyMinus, bClearCart, bCheckout });

        _gridCart = new DataGridView { Dock = DockStyle.Fill };
        StyleGrid(_gridCart);
        split.Panel2.Controls.AddRange(new Control[] { _gridCart, rightBot });
        tabPos.Controls.Add(split);

        var tabOrders = new TabPage("📊 Doanh thu & Kho hàng") { BackColor = BgDark, Padding = new Padding(12) };
        var topStats = new Panel { Dock = DockStyle.Top, Height = 96, BackColor = CardDark, Padding = new Padding(12) };
        _lblRevenue = new Label { Text = "Doanh thu hôm nay: 0 đ", Font = new Font("Segoe UI", 13F, FontStyle.Bold), ForeColor = AccentAmber, Location = new Point(12, 10), AutoSize = true };
        _txtNewName = new TextBox { Location = new Point(12, 48), Width = 240, BackColor = SubDark, ForeColor = TextMain, PlaceholderText = "Tên sản phẩm mới..." };
        _txtNewPrice = new TextBox { Location = new Point(260, 48), Width = 140, BackColor = SubDark, ForeColor = TextMain, PlaceholderText = "Giá bán (VD: 55000)" };
        var bNewProd = MakeBtn("+ Nhập hàng mới", AccentCyan, 160, 32); bNewProd.Location = new Point(410, 46); bNewProd.Click += (_, _) => AddNewProduct();
        var bExpCsv = MakeBtn("⬇ Xuất CSV đơn hàng", AccentGreen, 180, 32); bExpCsv.Location = new Point(580, 46); bExpCsv.Click += (_, _) => ExportOrdersCsv();
        topStats.Controls.AddRange(new Control[] { _lblRevenue, _txtNewName, _txtNewPrice, bNewProd, bExpCsv });

        _gridOrders = new DataGridView { Dock = DockStyle.Fill };
        StyleGrid(_gridOrders);
        tabOrders.Controls.AddRange(new Control[] { _gridOrders, topStats });

        tabs.TabPages.AddRange(new[] { tabPos, tabOrders });
        Controls.AddRange(new Control[] { tabs, header });

        LoadPosData();
        RefreshCatalog();
        RefreshCart();
        RefreshOrders();

        var clockTimer = new System.Windows.Forms.Timer { Interval = 1000 };
        clockTimer.Tick += (_, _) => _clockLabel.Text = DateTime.Now.ToString("HH:mm:ss");
        clockTimer.Start();
    }

    private void LoadPosData()
    {
        var pFile = DataFile("catalog.json");
        if (File.Exists(pFile))
        {
            try { _catalog = JsonSerializer.Deserialize<List<ProductItem>>(File.ReadAllText(pFile)) ?? new(); } catch { }
        }
        if (_catalog.Count == 0)
        {
            _catalog = new List<ProductItem>
            {
                new() { Code = "SP01", Name = "Gói dịch vụ Tiêu chuẩn", Price = 150000, Stock = 99 },
                new() { Code = "SP02", Name = "Gói Doanh nghiệp Pro", Price = 490000, Stock = 50 },
                new() { Code = "SP03", Name = "Phụ kiện & Thiết bị POS", Price = 320000, Stock = 35 },
                new() { Code = "SP04", Name = "Cà phê / Đồ uống đặc biệt", Price = 45000, Stock = 120 },
            };
        }
        var oFile = DataFile("orders.json");
        if (File.Exists(oFile))
        {
            try { _orders = JsonSerializer.Deserialize<List<OrderRecord>>(File.ReadAllText(oFile)) ?? new(); } catch { }
        }
    }

    private void SavePosData()
    {
        File.WriteAllText(DataFile("catalog.json"), JsonSerializer.Serialize(_catalog, new JsonSerializerOptions { WriteIndented = true }));
        File.WriteAllText(DataFile("orders.json"), JsonSerializer.Serialize(_orders, new JsonSerializerOptions { WriteIndented = true }));
    }

    private void RefreshCatalog()
    {
        var q = _txtSearch.Text.Trim().ToLowerInvariant();
        _gridCatalog.DataSource = _catalog
            .Where(x => string.IsNullOrEmpty(q) || x.Name.ToLowerInvariant().Contains(q) || x.Code.ToLowerInvariant().Contains(q))
            .Select(x => new { Ma = x.Code, TenSanPham = x.Name, Gia = x.Price.ToString("N0"), TonKho = x.Stock })
            .ToList();
    }

    private void RefreshCart()
    {
        _gridCart.DataSource = _cart.Select(c => new { SanPham = c.Name, SL = c.Qty, ThanhTien = c.Subtotal.ToString("N0") }).ToList();
        decimal total = _cart.Sum(c => c.Subtotal);
        _lblCartTotal.Text = "Tổng thanh toán: " + total.ToString("N0") + " đ";
    }

    private void RefreshOrders()
    {
        _gridOrders.DataSource = _orders.Select(o => new { MaHD = o.OrderId, ThoiGian = o.CreatedAt, SoMon = o.ItemCount, TongTien = o.Total.ToString("N0") }).ToList();
        decimal rev = _orders.Sum(o => o.Total);
        _lblRevenue.Text = "Tổng doanh thu: " + rev.ToString("N0") + " đ (" + _orders.Count + " đơn)";
    }

    private void AddSelectedToCart()
    {
        if (_gridCatalog.SelectedRows.Count == 0) return;
        string code = Convert.ToString(_gridCatalog.SelectedRows[0].Cells[0].Value) ?? "";
        var prod = _catalog.FirstOrDefault(p => p.Code == code);
        if (prod == null || prod.Stock <= 0) return;
        var existing = _cart.FirstOrDefault(c => c.Code == code);
        if (existing != null) existing.Qty++;
        else _cart.Add(new CartLine { Code = prod.Code, Name = prod.Name, Price = prod.Price, Qty = 1 });
        RefreshCart();
    }

    private void ChangeCartQty(int delta)
    {
        if (_gridCart.SelectedRows.Count == 0) return;
        int idx = _gridCart.SelectedRows[0].Index;
        if (idx < 0 || idx >= _cart.Count) return;
        _cart[idx].Qty += delta;
        if (_cart[idx].Qty <= 0) _cart.RemoveAt(idx);
        RefreshCart();
    }

    private void CheckoutCart()
    {
        if (_cart.Count == 0) { MessageBox.Show("Giỏ hàng đang trống."); return; }
        decimal total = _cart.Sum(c => c.Subtotal);
        int count = _cart.Sum(c => c.Qty);
        foreach (var line in _cart)
        {
            var prod = _catalog.FirstOrDefault(p => p.Code == line.Code);
            if (prod != null) prod.Stock = Math.Max(0, prod.Stock - line.Qty);
        }
        var rec = new OrderRecord { OrderId = "HD-" + DateTime.Now.ToString("HHmmss"), CreatedAt = DateTime.Now.ToString("dd/MM/yyyy HH:mm"), ItemCount = count, Total = total };
        _orders.Insert(0, rec);
        _cart.Clear();
        SavePosData();
        RefreshCatalog();
        RefreshCart();
        RefreshOrders();
        MessageBox.Show("Thanh toán thành công hóa đơn " + rec.OrderId + "\\nTổng tiền: " + total.ToString("N0") + " đ", "${N(t.name)}");
    }

    private void AddNewProduct()
    {
        var name = _txtNewName.Text.Trim();
        if (string.IsNullOrEmpty(name) || !decimal.TryParse(_txtNewPrice.Text.Trim(), out decimal price)) return;
        _catalog.Insert(0, new ProductItem { Code = "SP" + (_catalog.Count + 1).ToString("D2"), Name = name, Price = price, Stock = 50 });
        _txtNewName.Clear(); _txtNewPrice.Clear();
        SavePosData();
        RefreshCatalog();
    }

    private void ExportOrdersCsv()
    {
        var sb = new StringBuilder("MaHD,ThoiGian,SoMon,TongTien\\n");
        foreach (var o in _orders) sb.AppendLine($"{o.OrderId},{o.CreatedAt},{o.ItemCount},{o.Total}");
        var p = DataFile("orders.csv");
        File.WriteAllText(p, sb.ToString(), new UTF8Encoding(true));
        MessageBox.Show("Đã xuất báo cáo tại:\\n" + p);
    }
}
`}function ye(t){const e=t.presetItems.slice(0,4).map((n,i)=>`new() { Id = "${i+1}", Title = "${N(n)}", Category = "${i===0?"Ưu tiên":"Công việc"}", Content = "${N(n)}\\r\\nChi tiết: ${N(t.description)}", Done = ${i===0?"true":"false"}, UpdatedAt = DateTime.Now.ToString("dd/MM HH:mm") }`).join(", ");return`${rt(t)}
public class NoteItem
{
    public string Id { get; set; } = "";
    public string Title { get; set; } = "";
    public string Category { get; set; } = "Công việc";
    public string Content { get; set; } = "";
    public bool Done { get; set; }
    public string UpdatedAt { get; set; } = "";
}

public class MainForm : Form
{
${ot(t)}
    private readonly Label _clockLabel;
    private readonly TextBox _txtSearch;
    private readonly ListBox _listNotes;
    private readonly TextBox _txtTitle;
    private readonly ComboBox _cmbCat;
    private readonly CheckBox _chkDone;
    private readonly TextBox _txtBody;
    private List<NoteItem> _notes = new();
    private List<NoteItem> _filtered = new();

    public MainForm()
    {
        Text = "${N(t.name)} — Ghi chú & Checklist";
        Size = new Size(940, 620);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = BgDark;
        ForeColor = TextMain;
        Font = new Font("Segoe UI", 9.5F);

        var header = BuildHeaderBar("Quản lý Ghi chú • Nhắc việc • Xuất Markdown offline", out _clockLabel);
        var split = new SplitContainer { Dock = DockStyle.Fill, SplitterDistance = 320 };

        var leftTop = new Panel { Dock = DockStyle.Top, Height = 82, BackColor = BgDark, Padding = new Padding(8) };
        _txtSearch = new TextBox { Location = new Point(8, 8), Width = 296, BackColor = SubDark, ForeColor = TextMain, PlaceholderText = "Tìm ghi chú..." };
        _txtSearch.TextChanged += (_, _) => RefreshList();
        var bNew = MakeBtn("+ Ghi chú mới", AccentCyan, 142, 32); bNew.Location = new Point(8, 42); bNew.Click += (_, _) => CreateNewNote();
        var bExp = MakeBtn("⬇ Xuất .MD", AccentAmber, 142, 32); bExp.Location = new Point(162, 42); bExp.Click += (_, _) => ExportMd();
        leftTop.Controls.AddRange(new Control[] { _txtSearch, bNew, bExp });

        _listNotes = new ListBox { Dock = DockStyle.Fill, BackColor = CardDark, ForeColor = TextMain, BorderStyle = BorderStyle.None, Font = new Font("Segoe UI", 10F), ItemHeight = 30 };
        _listNotes.SelectedIndexChanged += (_, _) => LoadSelectedToEditor();
        split.Panel1.Controls.AddRange(new Control[] { _listNotes, leftTop });

        var editorTop = new Panel { Dock = DockStyle.Top, Height = 104, BackColor = CardDark, Padding = new Padding(14) };
        _txtTitle = new TextBox { Location = new Point(14, 12), Width = 560, BackColor = SubDark, ForeColor = TextMain, Font = new Font("Segoe UI", 11F, FontStyle.Bold) };
        _cmbCat = new ComboBox { Location = new Point(14, 54), Width = 160, BackColor = SubDark, ForeColor = TextMain, DropDownStyle = ComboBoxStyle.DropDownList };
        _cmbCat.Items.AddRange(new object[] { "Ưu tiên", "Công việc", "Ý tưởng", "Cá nhân" });
        _cmbCat.SelectedIndex = 1;
        _chkDone = new CheckBox { Text = "Đã hoàn thành", ForeColor = AccentGreen, Location = new Point(190, 56), AutoSize = true };
        var bSave = MakeBtn("💾 Lưu thay đổi", AccentGreen, 130, 32); bSave.Location = new Point(330, 50); bSave.Click += (_, _) => SaveCurrentEditor();
        var bDel = MakeBtn("🗑 Xóa", AccentRed, 95, 32); bDel.Location = new Point(470, 50); bDel.Click += (_, _) => DeleteCurrent();
        editorTop.Controls.AddRange(new Control[] { _txtTitle, _cmbCat, _chkDone, bSave, bDel });

        _txtBody = new TextBox { Dock = DockStyle.Fill, Multiline = true, ScrollBars = ScrollBars.Vertical, BackColor = Color.FromArgb(14, 22, 40), ForeColor = TextMain, BorderStyle = BorderStyle.None, Font = new Font("Segoe UI", 10.5F), Padding = new Padding(12) };
        split.Panel2.Controls.AddRange(new Control[] { _txtBody, editorTop });

        Controls.AddRange(new Control[] { split, header });
        LoadNotes();
        RefreshList();
        if (_filtered.Count > 0) _listNotes.SelectedIndex = 0;

        var clockTimer = new System.Windows.Forms.Timer { Interval = 1000 };
        clockTimer.Tick += (_, _) => _clockLabel.Text = DateTime.Now.ToString("HH:mm:ss");
        clockTimer.Start();
    }

    private void LoadNotes()
    {
        var p = DataFile("notes.json");
        if (File.Exists(p))
        {
            try { _notes = JsonSerializer.Deserialize<List<NoteItem>>(File.ReadAllText(p)) ?? new(); } catch { }
        }
        if (_notes.Count == 0) _notes = new List<NoteItem> { ${e} };
    }

    private void Persist() => File.WriteAllText(DataFile("notes.json"), JsonSerializer.Serialize(_notes, new JsonSerializerOptions { WriteIndented = true }));

    private void RefreshList()
    {
        var q = _txtSearch.Text.Trim().ToLowerInvariant();
        _filtered = _notes.Where(n => string.IsNullOrEmpty(q) || n.Title.ToLowerInvariant().Contains(q) || n.Content.ToLowerInvariant().Contains(q)).ToList();
        _listNotes.Items.Clear();
        foreach (var n in _filtered) _listNotes.Items.Add((n.Done ? "[✓] " : "[ ] ") + n.Title);
    }

    private void LoadSelectedToEditor()
    {
        int i = _listNotes.SelectedIndex;
        if (i < 0 || i >= _filtered.Count) return;
        var n = _filtered[i];
        _txtTitle.Text = n.Title;
        _cmbCat.SelectedItem = _cmbCat.Items.Contains(n.Category) ? n.Category : "Công việc";
        _chkDone.Checked = n.Done;
        _txtBody.Text = n.Content;
    }

    private void CreateNewNote()
    {
        var n = new NoteItem { Id = Guid.NewGuid().ToString("N")[..6], Title = "Ghi chú mới " + (_notes.Count + 1), Category = "Công việc", Content = "", Done = false, UpdatedAt = DateTime.Now.ToString("dd/MM HH:mm") };
        _notes.Insert(0, n);
        Persist();
        RefreshList();
        _listNotes.SelectedIndex = 0;
    }

    private void SaveCurrentEditor()
    {
        int i = _listNotes.SelectedIndex;
        if (i < 0 || i >= _filtered.Count) { CreateNewNote(); return; }
        var n = _filtered[i];
        n.Title = string.IsNullOrWhiteSpace(_txtTitle.Text) ? "Không tiêu đề" : _txtTitle.Text.Trim();
        n.Category = Convert.ToString(_cmbCat.SelectedItem) ?? "Công việc";
        n.Done = _chkDone.Checked;
        n.Content = _txtBody.Text;
        n.UpdatedAt = DateTime.Now.ToString("dd/MM HH:mm");
        Persist();
        RefreshList();
        if (i < _listNotes.Items.Count) _listNotes.SelectedIndex = i;
    }

    private void DeleteCurrent()
    {
        int i = _listNotes.SelectedIndex;
        if (i < 0 || i >= _filtered.Count) return;
        _notes.Remove(_filtered[i]);
        Persist();
        RefreshList();
    }

    private void ExportMd()
    {
        var sb = new StringBuilder("# ${N(t.name)}\\n\\n");
        foreach (var n in _notes) sb.AppendLine($"## {(n.Done ? "[x]" : "[ ]")} {n.Title} ({n.Category})\\n{n.Content}\\n");
        var p = DataFile("${t.slug}-notes.md");
        File.WriteAllText(p, sb.ToString(), Encoding.UTF8);
        MessageBox.Show("Đã xuất Markdown tại:\\n" + p);
    }
}
`}function xe(t){const e=t.presetItems.slice(0,5).map((n,i)=>`new() { Code = "HS-${101+i}", Title = "${N(n)}", Group = "${i===0?"Trọng tâm":"Nghiệp vụ"}", Status = "${i===0?"Hoàn tất":"Đang xử lý"}", Notes = "Khởi tạo từ MRT SOFT HUB" }`).join(", ");return`${rt(t)}
public class DataRowItem
{
    public string Code { get; set; } = "";
    public string Title { get; set; } = "";
    public string Group { get; set; } = "";
    public string Status { get; set; } = "Đang xử lý";
    public string Notes { get; set; } = "";
}

public class MainForm : Form
{
${ot(t)}
    private readonly Label _clockLabel;
    private readonly Label _kpiLabel;
    private readonly TextBox _txtSearch;
    private readonly TextBox _txtTitle;
    private readonly TextBox _txtGroup;
    private readonly ComboBox _cmbStatus;
    private readonly TextBox _txtNotes;
    private readonly DataGridView _grid;
    private List<DataRowItem> _rows = new();

    public MainForm()
    {
        Text = "${N(t.name)} — ${N(t.domainLabel)}";
        Size = new Size(980, 640);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = BgDark;
        ForeColor = TextMain;
        Font = new Font("Segoe UI", 9.5F);

        var header = BuildHeaderBar("${N(t.tagline)} • Bảo hành ${t.warrantyMonths} tháng", out _clockLabel);
        var tabs = new TabControl { Dock = DockStyle.Fill };

        // Tab 1: CRUD Manager
        var tabData = new TabPage("📋 Quản lý dữ liệu") { BackColor = BgDark, Padding = new Padding(10) };
        var topForm = new Panel { Dock = DockStyle.Top, Height = 128, BackColor = CardDark, Padding = new Padding(12) };
        _kpiLabel = new Label { Text = "KPI: 0 hồ sơ", Font = new Font("Segoe UI", 10F, FontStyle.Bold), ForeColor = AccentGreen, Location = new Point(12, 10), AutoSize = true };
        _txtSearch = new TextBox { Location = new Point(540, 8), Width = 380, BackColor = SubDark, ForeColor = TextMain, PlaceholderText = "Tìm kiếm nhanh theo mã, tên, nhóm..." };
        _txtSearch.TextChanged += (_, _) => RefreshGrid();

        _txtTitle = new TextBox { Location = new Point(12, 42), Width = 280, BackColor = SubDark, ForeColor = TextMain, PlaceholderText = "Tên bản ghi / Tiêu đề..." };
        _txtGroup = new TextBox { Location = new Point(300, 42), Width = 170, BackColor = SubDark, ForeColor = TextMain, PlaceholderText = "Phân nhóm / Khu vực..." };
        _cmbStatus = new ComboBox { Location = new Point(478, 42), Width = 140, BackColor = SubDark, ForeColor = TextMain, DropDownStyle = ComboBoxStyle.DropDownList };
        _cmbStatus.Items.AddRange(new object[] { "Đang xử lý", "Hoàn tất", "Cần rà soát" });
        _cmbStatus.SelectedIndex = 0;
        _txtNotes = new TextBox { Location = new Point(626, 42), Width = 294, BackColor = SubDark, ForeColor = TextMain, PlaceholderText = "Ghi chú chi tiết..." };

        var bAdd = MakeBtn("+ Thêm mới", AccentCyan, 135, 34); bAdd.Location = new Point(12, 82); bAdd.Click += (_, _) => AddRecord();
        var bToggle = MakeBtn("✓ Đổi trạng thái", AccentGreen, 150, 34); bToggle.Location = new Point(155, 82); bToggle.Click += (_, _) => ToggleStatus();
        var bDel = MakeBtn("🗑 Xóa dòng", AccentRed, 120, 34); bDel.Location = new Point(313, 82); bDel.Click += (_, _) => DeleteRecord();
        var bCsv = MakeBtn("⬇ Xuất CSV", AccentAmber, 130, 34); bCsv.Location = new Point(441, 82); bCsv.Click += (_, _) => ExportCsv();
        topForm.Controls.AddRange(new Control[] { _kpiLabel, _txtSearch, _txtTitle, _txtGroup, _cmbStatus, _txtNotes, bAdd, bToggle, bDel, bCsv });

        _grid = new DataGridView { Dock = DockStyle.Fill };
        StyleGrid(_grid);
        tabData.Controls.AddRange(new Control[] { _grid, topForm });

        // Tab 2: Checklist & Settings
        var tabTools = new TabPage("⚙ Nghiệp vụ & Hệ thống") { BackColor = BgDark, Padding = new Padding(14) };
        var chkList = new CheckedListBox { Dock = DockStyle.Top, Height = 280, BackColor = CardDark, ForeColor = TextMain, BorderStyle = BorderStyle.None, Font = new Font("Segoe UI", 10.5F), CheckOnClick = true };
        foreach (var step in new[] { ${t.guideSteps.map(n=>`"${N(n)}"`).join(", ")} }) chkList.Items.Add(step, false);

        var toolsFlow = new FlowLayoutPanel { Dock = DockStyle.Top, Height = 64, Padding = new Padding(0, 12, 0, 0) };
        var bOpenDir = MakeBtn("📂 Mở thư mục dữ liệu", AccentCyan, 200, 38); bOpenDir.Click += (_, _) => OpenSystemUri(_dataDir);
        var bWinApps = MakeBtn("⚙ Cài đặt Hệ thống Win", SubDark, 200, 38); bWinApps.Click += (_, _) => OpenSystemUri("ms-settings:appsfeatures");
        toolsFlow.Controls.AddRange(new Control[] { bOpenDir, bWinApps });
        tabTools.Controls.AddRange(new Control[] { toolsFlow, chkList });

        tabs.TabPages.AddRange(new[] { tabData, tabTools });
        Controls.AddRange(new Control[] { tabs, header });

        LoadRows();
        RefreshGrid();

        var clockTimer = new System.Windows.Forms.Timer { Interval = 1000 };
        clockTimer.Tick += (_, _) => _clockLabel.Text = DateTime.Now.ToString("HH:mm:ss");
        clockTimer.Start();
    }

    private void LoadRows()
    {
        var p = DataFile("records.json");
        if (File.Exists(p))
        {
            try { _rows = JsonSerializer.Deserialize<List<DataRowItem>>(File.ReadAllText(p)) ?? new(); } catch { }
        }
        if (_rows.Count == 0) _rows = new List<DataRowItem> { ${e} };
    }

    private void Persist() => File.WriteAllText(DataFile("records.json"), JsonSerializer.Serialize(_rows, new JsonSerializerOptions { WriteIndented = true }));

    private void RefreshGrid()
    {
        var q = _txtSearch.Text.Trim().ToLowerInvariant();
        var view = _rows.Where(r => string.IsNullOrEmpty(q) || r.Title.ToLowerInvariant().Contains(q) || r.Code.ToLowerInvariant().Contains(q) || r.Group.ToLowerInvariant().Contains(q)).ToList();
        _grid.DataSource = view.Select(r => new { Ma = r.Code, TieuDe = r.Title, Nhom = r.Group, TrangThai = r.Status, GhiChu = r.Notes }).ToList();
        int done = _rows.Count(r => r.Status == "Hoàn tất");
        _kpiLabel.Text = $"Tổng: {_rows.Count} bản ghi  •  Hoàn tất: {done}  •  Đang xử lý: {_rows.Count - done}";
    }

    private void AddRecord()
    {
        if (string.IsNullOrWhiteSpace(_txtTitle.Text)) return;
        _rows.Insert(0, new DataRowItem
        {
            Code = "HS-" + (_rows.Count + 101),
            Title = _txtTitle.Text.Trim(),
            Group = string.IsNullOrWhiteSpace(_txtGroup.Text) ? "Chung" : _txtGroup.Text.Trim(),
            Status = Convert.ToString(_cmbStatus.SelectedItem) ?? "Đang xử lý",
            Notes = _txtNotes.Text.Trim()
        });
        _txtTitle.Clear(); _txtNotes.Clear();
        Persist(); RefreshGrid();
    }

    private void ToggleStatus()
    {
        if (_grid.SelectedRows.Count == 0) return;
        string code = Convert.ToString(_grid.SelectedRows[0].Cells[0].Value) ?? "";
        var row = _rows.FirstOrDefault(r => r.Code == code);
        if (row == null) return;
        row.Status = row.Status == "Hoàn tất" ? "Đang xử lý" : "Hoàn tất";
        Persist(); RefreshGrid();
    }

    private void DeleteRecord()
    {
        if (_grid.SelectedRows.Count == 0) return;
        string code = Convert.ToString(_grid.SelectedRows[0].Cells[0].Value) ?? "";
        _rows.RemoveAll(r => r.Code == code);
        Persist(); RefreshGrid();
    }

    private void ExportCsv()
    {
        var sb = new StringBuilder("Ma,TieuDe,Nhom,TrangThai,GhiChu\\n");
        foreach (var r in _rows) sb.AppendLine($"\\"{r.Code}\\",\\"{r.Title.Replace("\\"", "\\"\\"")}\\",\\"{r.Group}\\",\\"{r.Status}\\",\\"{r.Notes.Replace("\\"", "\\"\\"")}\\"");
        var p = DataFile("${t.slug}-records.csv");
        File.WriteAllText(p, sb.ToString(), new UTF8Encoding(true));
        MessageBox.Show("Đã xuất CSV tại:\\n" + p);
    }
}
`}function we(t){const e=t.requirementFlags||{},n=!!e.contacts,i=!!e.customizable,a=t.theme==="light",s=n?`
        var contactsPanel = new Panel { Dock = DockStyle.Top, Height = 78, Padding = new Padding(0, 4, 0, 4) };
        var lblContacts = new Label { Text = "Danh bạ (chọn để điền số):", Dock = DockStyle.Top, Height = 20, ForeColor = TextMuted };
        _cmbContacts = new ComboBox { Dock = DockStyle.Top, DropDownStyle = ComboBoxStyle.DropDownList, Font = new Font("Segoe UI", 10F) };
        _cmbContacts.SelectedIndexChanged += (_, _) =>
        {
            if (_cmbContacts.SelectedIndex >= 0 && _cmbContacts.SelectedIndex < _contacts.Count)
                _txtPhone.Text = _contacts[_cmbContacts.SelectedIndex].Number;
        };
        var saveRow = new FlowLayoutPanel { Dock = DockStyle.Top, Height = 32, WrapContents = false };
        _txtContactName = new TextBox { Width = 160, PlaceholderText = "Tên liên hệ mới" };
        var btnSaveContact = MakeBtn("+ Lưu số vào danh bạ", AccentCyan, 170, 26);
        btnSaveContact.Click += (_, _) => AddContactFromInputs();
        saveRow.Controls.AddRange(new Control[] { _txtContactName, btnSaveContact });
        contactsPanel.Controls.AddRange(new Control[] { saveRow, _cmbContacts, lblContacts });
`:"",c=n?"contactsPanel, ":"",r=i?`
        var btnTheme = MakeBtn("Đổi Sáng/Tối", Color.FromArgb(99, 102, 241), 120, 36);
        btnTheme.Click += (_, _) => { _light = !_light; ApplyTheme(_light); SaveSettings(); };
        quickFlow.Controls.Add(btnTheme);
`:"";return`${rt(t)}
public class CallRecord
{
    public string Time { get; set; } = "";
    public string Number { get; set; } = "";
    public string Note { get; set; } = "";
}

public class ContactItem
{
    public string Name { get; set; } = "";
    public string Number { get; set; } = "";
}

public class AppSettings
{
    public bool Light { get; set; }
}

public class MainForm : Form
{
${ot(t)}
    private readonly Label _clockLabel;
    private readonly TextBox _txtCalcDisplay;
    private readonly TextBox _txtPhone;
    private readonly ListBox _lstCalcHistory;
    private readonly ListBox _lstCallHistory;
    private readonly Label _lblCallStatus;
    private ComboBox? _cmbContacts;
    private TextBox? _txtContactName;
    private readonly List<ContactItem> _contacts = new();
    private bool _light = ${a?"true":"false"};
    private double _acc = 0;
    private string _op = "";
    private bool _freshEntry = true;
    private readonly List<CallRecord> _calls = new();

    public MainForm()
    {
        Text = "${N(t.name)} — Máy tính & Gọi điện";
        Size = new Size(1000, 680);
        MinimumSize = new Size(880, 600);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = BgDark;
        ForeColor = TextMain;

        var header = BuildHeaderBar("Máy tính cơ bản + Bàn phím quay số${n?" + Danh bạ":""}${i?" + Giao diện tùy chỉnh":""} (v${t.revisionNumber||1})", out _clockLabel);
        var mainSplit = new TableLayoutPanel
        {
            Dock = DockStyle.Fill,
            ColumnCount = 2,
            RowCount = 1,
            Padding = new Padding(14)
        };
        mainSplit.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 50));
        mainSplit.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 50));

        // Left: Calculator
        var calcPanel = new Panel { Dock = DockStyle.Fill, BackColor = CardDark, Padding = new Padding(14), Margin = new Padding(0, 0, 8, 0) };
        var lblCalcTitle = new Label { Text = "MÁY TÍNH CƠ BẢN", Dock = DockStyle.Top, Height = 26, Font = new Font("Segoe UI", 11F, FontStyle.Bold), ForeColor = AccentCyan };
        _txtCalcDisplay = new TextBox
        {
            Dock = DockStyle.Top,
            Height = 48,
            Text = "0",
            ReadOnly = true,
            TextAlign = HorizontalAlignment.Right,
            Font = new Font("Consolas", 22F, FontStyle.Bold),
            BackColor = SubDark,
            ForeColor = TextMain,
            BorderStyle = BorderStyle.FixedSingle
        };

        var padGrid = new TableLayoutPanel { Dock = DockStyle.Top, Height = 260, ColumnCount = 4, RowCount = 5, Padding = new Padding(0, 10, 0, 10) };
        for (int c = 0; c < 4; c++) padGrid.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25));
        for (int r = 0; r < 5; r++) padGrid.RowStyles.Add(new RowStyle(SizeType.Percent, 20));
        string[,] keys = {
            { "C", "⌫", "%", "/" },
            { "7", "8", "9", "*" },
            { "4", "5", "6", "-" },
            { "1", "2", "3", "+" },
            { "0", ".", "CALL", "=" }
        };
        for (int r = 0; r < 5; r++)
        {
            for (int c = 0; c < 4; c++)
            {
                string k = keys[r, c];
                Color btnColor = k == "=" ? AccentGreen : k == "CALL" ? Color.FromArgb(14, 165, 233) : ("/*-+%".Contains(k) ? Color.FromArgb(51, 65, 85) : Color.FromArgb(30, 41, 59));
                var btn = MakeBtn(k == "CALL" ? "Gọi số" : k, btnColor, 60, 42);
                btn.Dock = DockStyle.Fill;
                btn.Margin = new Padding(4);
                btn.Click += (_, _) => OnCalcKey(k);
                padGrid.Controls.Add(btn, c, r);
            }
        }

        var lblHist = new Label { Text = "Lịch sử phép tính:", Dock = DockStyle.Top, Height = 22, ForeColor = TextMuted };
        _lstCalcHistory = new ListBox { Dock = DockStyle.Fill, BackColor = SubDark, ForeColor = TextMain, BorderStyle = BorderStyle.None, Font = new Font("Consolas", 10F) };
        calcPanel.Controls.AddRange(new Control[] { _lstCalcHistory, lblHist, padGrid, _txtCalcDisplay, lblCalcTitle });

        // Right: Phone Dialer, Contacts & Call Log
        var dialPanel = new Panel { Dock = DockStyle.Fill, BackColor = CardDark, Padding = new Padding(14), Margin = new Padding(8, 0, 0, 0) };
        var lblDialTitle = new Label { Text = "BÀN PHÍM QUAY SỐ & CUỘC GỌI", Dock = DockStyle.Top, Height = 26, Font = new Font("Segoe UI", 11F, FontStyle.Bold), ForeColor = AccentGreen };
        _txtPhone = new TextBox
        {
            Dock = DockStyle.Top,
            Height = 40,
            Text = "0901234567",
            Font = new Font("Consolas", 17F, FontStyle.Bold),
            BackColor = SubDark,
            ForeColor = TextMain,
            BorderStyle = BorderStyle.FixedSingle
        };

        var quickFlow = new FlowLayoutPanel { Dock = DockStyle.Top, Height = 88, Padding = new Padding(0, 8, 0, 8) };
        var btnCallNow = MakeBtn("Gọi ngay (tel:)", AccentGreen, 165, 36);
        btnCallNow.Click += (_, _) => StartPhoneCall(_txtPhone.Text);
        var btnClearPhone = MakeBtn("Xóa số", Color.FromArgb(71, 85, 105), 95, 36);
        btnClearPhone.Click += (_, _) => _txtPhone.Clear();
        var btnSos = MakeBtn("Khẩn cấp 115", AccentAmber, 130, 36);
        btnSos.Click += (_, _) => { _txtPhone.Text = "115"; StartPhoneCall("115"); };
        quickFlow.Controls.AddRange(new Control[] { btnCallNow, btnClearPhone, btnSos });
${r}${s}
        _lblCallStatus = new Label
        {
            Text = "Sẵn sàng quay số qua trình gọi mặc định Windows (tel:) hoặc kết nối điện thoại.",
            Dock = DockStyle.Top,
            Height = 36,
            ForeColor = AccentCyan,
            Font = new Font("Segoe UI", 9.5F, FontStyle.Bold)
        };
        var lblCallHist = new Label { Text = "Nhật ký cuộc gọi gần đây:", Dock = DockStyle.Top, Height = 22, ForeColor = TextMuted };
        _lstCallHistory = new ListBox { Dock = DockStyle.Fill, BackColor = SubDark, ForeColor = TextMain, BorderStyle = BorderStyle.None, Font = new Font("Segoe UI", 9.5F) };
        dialPanel.Controls.AddRange(new Control[] { _lstCallHistory, lblCallHist, _lblCallStatus, ${c}quickFlow, _txtPhone, lblDialTitle });

        mainSplit.Controls.Add(calcPanel, 0, 0);
        mainSplit.Controls.Add(dialPanel, 1, 0);
        Controls.AddRange(new Control[] { mainSplit, header });

        var t = new System.Windows.Forms.Timer { Interval = 1000 };
        t.Tick += (_, _) => _clockLabel.Text = DateTime.Now.ToString("HH:mm:ss");
        t.Start();
        LoadSettings();
        LoadContacts();
        LoadCallHistory();
        ApplyTheme(_light);
    }

    private void ApplyTheme(bool light)
    {
        Color bg = light ? Color.FromArgb(241, 245, 249) : BgDark;
        Color card = light ? Color.White : CardDark;
        Color sub = light ? Color.FromArgb(226, 232, 240) : SubDark;
        Color txt = light ? Color.FromArgb(15, 23, 42) : TextMain;
        BackColor = bg;
        ForeColor = txt;
        void Walk(Control.ControlCollection items)
        {
            foreach (Control c in items)
            {
                if (c is TextBox || c is ListBox || c is ComboBox)
                {
                    c.BackColor = sub;
                    c.ForeColor = txt;
                }
                else if (c is Panel || c is TableLayoutPanel || c is FlowLayoutPanel)
                {
                    c.BackColor = c.Parent == this ? bg : card;
                }
                if (c.HasChildren) Walk(c.Controls);
            }
        }
        Walk(Controls);
    }

    private string SettingsPath() => DataFile("${t.slug}-settings.json");
    private void LoadSettings()
    {
        try
        {
            if (File.Exists(SettingsPath()))
            {
                var s = JsonSerializer.Deserialize<AppSettings>(File.ReadAllText(SettingsPath()));
                if (s != null) _light = s.Light;
            }
        }
        catch { }
    }
    private void SaveSettings()
    {
        try { File.WriteAllText(SettingsPath(), JsonSerializer.Serialize(new AppSettings { Light = _light })); } catch { }
    }

    private void LoadContacts()
    {
        var p = DataFile("${t.slug}-contacts.json");
        if (File.Exists(p))
        {
            try
            {
                var list = JsonSerializer.Deserialize<List<ContactItem>>(File.ReadAllText(p));
                if (list != null) _contacts.AddRange(list);
            }
            catch { }
        }
        if (_contacts.Count == 0)
        {
            _contacts.Add(new ContactItem { Name = "Hỗ trợ Kỹ thuật", Number = "0901234567" });
            _contacts.Add(new ContactItem { Name = "Khách hàng VIP", Number = "0988777666" });
            _contacts.Add(new ContactItem { Name = "Cấp cứu", Number = "115" });
        }
        RefreshContacts();
    }

    private void SaveContacts()
    {
        File.WriteAllText(DataFile("${t.slug}-contacts.json"), JsonSerializer.Serialize(_contacts));
    }

    private void RefreshContacts()
    {
        if (_cmbContacts == null) return;
        _cmbContacts.Items.Clear();
        foreach (var c in _contacts) _cmbContacts.Items.Add(c.Name + "  —  " + c.Number);
    }

    private void AddContactFromInputs()
    {
        string name = (_txtContactName?.Text ?? "").Trim();
        string num = _txtPhone.Text.Trim();
        if (string.IsNullOrEmpty(name) || string.IsNullOrEmpty(num))
        {
            MessageBox.Show("Nhập tên liên hệ và số điện thoại trước khi lưu.", "${N(t.name)}");
            return;
        }
        _contacts.Insert(0, new ContactItem { Name = name, Number = num });
        SaveContacts();
        RefreshContacts();
        _txtContactName?.Clear();
    }

    private void OnCalcKey(string k)
    {
        if (k == "CALL")
        {
            _txtPhone.Text = _txtCalcDisplay.Text.Replace(".", "");
            StartPhoneCall(_txtPhone.Text);
            return;
        }
        if (k == "C") { _txtCalcDisplay.Text = "0"; _acc = 0; _op = ""; _freshEntry = true; return; }
        if (k == "⌫")
        {
            _txtCalcDisplay.Text = _txtCalcDisplay.Text.Length > 1 ? _txtCalcDisplay.Text[..^1] : "0";
            return;
        }
        if (k == "%")
        {
            if (double.TryParse(_txtCalcDisplay.Text, NumberStyles.Any, CultureInfo.InvariantCulture, out var v))
                _txtCalcDisplay.Text = (v / 100.0).ToString(CultureInfo.InvariantCulture);
            return;
        }
        if ("+-*/".Contains(k))
        {
            if (double.TryParse(_txtCalcDisplay.Text, NumberStyles.Any, CultureInfo.InvariantCulture, out var cur)) _acc = cur;
            _op = k;
            _freshEntry = true;
            return;
        }
        if (k == "=")
        {
            if (!double.TryParse(_txtCalcDisplay.Text, NumberStyles.Any, CultureInfo.InvariantCulture, out var rhs) || string.IsNullOrEmpty(_op)) return;
            double res = _op switch
            {
                "+" => _acc + rhs,
                "-" => _acc - rhs,
                "*" => _acc * rhs,
                "/" => Math.Abs(rhs) < 1e-12 ? 0 : _acc / rhs,
                _ => rhs
            };
            string expr = $"{_acc} {_op} {rhs} = {res}";
            _lstCalcHistory.Items.Insert(0, expr);
            _txtCalcDisplay.Text = res.ToString(CultureInfo.InvariantCulture);
            _op = "";
            _freshEntry = true;
            return;
        }
        if (_freshEntry) { _txtCalcDisplay.Text = k == "." ? "0." : k; _freshEntry = false; }
        else if (!(k == "." && _txtCalcDisplay.Text.Contains('.'))) _txtCalcDisplay.Text += k;
    }

    private void StartPhoneCall(string rawNumber)
    {
        string num = new string((rawNumber ?? "").Where(ch => char.IsDigit(ch) || ch == '+' || ch == '*' || ch == '#').ToArray());
        if (string.IsNullOrWhiteSpace(num))
        {
            MessageBox.Show("Vui lòng nhập số điện thoại hợp lệ.", "${N(t.name)}");
            return;
        }
        _lblCallStatus.Text = $"Đang gọi tới {num} lúc {DateTime.Now:HH:mm:ss}...";
        _calls.Insert(0, new CallRecord { Time = DateTime.Now.ToString("HH:mm:ss"), Number = num, Note = "Khởi tạo từ Windows Dialer" });
        SaveCallHistory();
        RefreshCallList();
        OpenSystemUri("tel:" + num);
    }

    private void LoadCallHistory()
    {
        var p = DataFile("${t.slug}-calls.json");
        if (File.Exists(p))
        {
            try
            {
                var list = JsonSerializer.Deserialize<List<CallRecord>>(File.ReadAllText(p));
                if (list != null) _calls.AddRange(list);
            }
            catch { }
        }
        RefreshCallList();
    }

    private void SaveCallHistory()
    {
        File.WriteAllText(DataFile("${t.slug}-calls.json"), JsonSerializer.Serialize(_calls));
    }

    private void RefreshCallList()
    {
        _lstCallHistory.Items.Clear();
        foreach (var c in _calls) _lstCallHistory.Items.Add($"[{c.Time}]  {c.Number}  —  {c.Note}");
    }
}
`}function Ce(t){return t.domain==="gps_mock"?ve(t):t.domain==="pos_sales"?fe(t):t.domain==="notes_tasks"?ye(t):t.domain==="calculator_dialer"?we(t):xe(t)}function ke(t){const e=`com.mrtsofthub.${t.pkgSlug}`,n=`<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools">
  <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
  <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
  <uses-permission android:name="android.permission.ACCESS_MOCK_LOCATION" tools:ignore="MockLocation" />
  <application android:label="@string/app_name">
    <activity android:name=".MainActivity" android:exported="true" android:windowSoftInputMode="adjustResize">
      <intent-filter>
        <action android:name="android.intent.action.MAIN" />
        <category android:name="android.intent.category.LAUNCHER" />
      </intent-filter>
    </activity>
  </application>
</manifest>
`,i=`<resources>
  <string name="app_name">${Y(t.name)}</string>
</resources>
`,a=t.guideSteps.map(c=>`"${K(c)}"`).join(`,
      `),s=`package ${e}

import android.Manifest
import android.app.Activity
import android.app.AlertDialog
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.location.Location
import android.location.LocationManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.provider.Settings
import android.text.InputType
import android.view.Gravity
import android.view.View
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import org.json.JSONArray
import org.json.JSONObject
import java.util.Locale

class MainActivity : Activity() {
  private lateinit var statusTv: TextView
  private lateinit var permBadgeTv: TextView
  private lateinit var mockToggleBtn: Button
  private lateinit var etLabel: EditText
  private lateinit var etLat: EditText
  private lateinit var etLng: EditText
  private lateinit var etAlt: EditText
  private lateinit var savedContainer: LinearLayout
  private lateinit var tabMockPane: LinearLayout
  private lateinit var tabGuidePane: LinearLayout
  private lateinit var tabSavedPane: LinearLayout

  private val handler = Handler(Looper.getMainLooper())
  private var isMocking = false
  private var mockLat = 21.028511
  private var mockLng = 105.804817
  private var mockAlt = 12.0

  private val mockTicker = object : Runnable {
    override fun run() {
      if (!isMocking) return
      val ok = pushSingleMockLocation(mockLat, mockLng, mockAlt)
      if (ok) {
        statusTv.text = String.format(Locale.US, "ĐANG GIẢ LẬP LIVE\\nLat: %.6f  |  Lng: %.6f  |  Alt: %.1fm", mockLat, mockLng, mockAlt)
        handler.postDelayed(this, 1500)
      }
    }
  }

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)

    val root = LinearLayout(this).apply {
      orientation = LinearLayout.VERTICAL
      setBackgroundColor(Color.parseColor("#0B1120"))
      setPadding(dp(14), dp(36), dp(14), dp(14))
    }

    val titleTv = TextView(this).apply {
      text = "${K(t.name)}"
      textSize = 20f
      setTypeface(null, Typeface.BOLD)
      setTextColor(Color.parseColor("#38BDF8"))
    }
    val subTv = TextView(this).apply {
      text = "GPS Mock Engine • Cài đặt nhanh & Hướng dẫn chi tiết"
      textSize = 12.5f
      setTextColor(Color.parseColor("#94A3B8"))
      setPadding(0, dp(2), 0, dp(10))
    }
    root.addView(titleTv)
    root.addView(subTv)

    val tabBar = LinearLayout(this).apply {
      orientation = LinearLayout.HORIZONTAL
      setPadding(0, 0, 0, dp(10))
    }
    val btnT1 = makeTabBtn("📍 Giả lập")
    val btnT2 = makeTabBtn("⚙ Cài đặt & HD")
    val btnT3 = makeTabBtn("💾 Đã lưu")
    tabBar.addView(btnT1, weightParams())
    tabBar.addView(btnT2, weightParams())
    tabBar.addView(btnT3, weightParams())
    root.addView(tabBar)

    val scroll = ScrollView(this)
    val content = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
    scroll.addView(content)
    root.addView(scroll, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f))

    // --- Tab 1: Mock Control ---
    tabMockPane = makeCard()
    statusTv = TextView(this).apply {
      text = "Trạng thái: Đang chờ — chọn vị trí mẫu hoặc nhập Lat/Lng"
      textSize = 13.5f
      setTypeface(null, Typeface.BOLD)
      setTextColor(Color.parseColor("#6EE7B7"))
      setPadding(0, 0, 0, dp(8))
    }
    permBadgeTv = TextView(this).apply {
      text = ""
      textSize = 12f
      setTextColor(Color.parseColor("#FCD34D"))
      setPadding(0, 0, 0, dp(10))
    }
    tabMockPane.addView(statusTv)
    tabMockPane.addView(permBadgeTv)

    val presetLbl = makeMutedLabel("Chọn nhanh thành phố mẫu:")
    tabMockPane.addView(presetLbl)
    val presetGrid = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
    val rowA = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
    val rowB = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
    rowA.addView(makePresetBtn("Hà Nội", 21.028511, 105.804817), weightParams())
    rowA.addView(makePresetBtn("TP.HCM", 10.776889, 106.700806), weightParams())
    rowA.addView(makePresetBtn("Đà Nẵng", 16.054407, 108.202167), weightParams())
    rowB.addView(makePresetBtn("Singapore", 1.352083, 103.819836), weightParams())
    rowB.addView(makePresetBtn("Tokyo", 35.676192, 139.650311), weightParams())
    rowB.addView(makePresetBtn("New York", 40.712776, -74.005974), weightParams())
    presetGrid.addView(rowA)
    presetGrid.addView(rowB)
    tabMockPane.addView(presetGrid)

    etLabel = makeInput("Tên vị trí (VD: Văn phòng)", "Hà Nội — Trung tâm", false)
    etLat = makeInput("Latitude (-90..90)", "21.028511", true)
    etLng = makeInput("Longitude (-180..180)", "105.804817", true)
    etAlt = makeInput("Altitude (m)", "12.0", true)
    tabMockPane.addView(makeMutedLabel("Tên địa điểm:"))
    tabMockPane.addView(etLabel)
    tabMockPane.addView(makeMutedLabel("Vĩ độ (Latitude):"))
    tabMockPane.addView(etLat)
    tabMockPane.addView(makeMutedLabel("Kinh độ (Longitude):"))
    tabMockPane.addView(etLng)
    tabMockPane.addView(makeMutedLabel("Độ cao (Altitude):"))
    tabMockPane.addView(etAlt)

    mockToggleBtn = makeActionBtn("▶ Bắt đầu Giả lập GPS", "#10B981") { toggleMockEngine() }
    val openMapsBtn = makeActionBtn("🗺 Xem trên Bản đồ", "#0284C7") {
      if (readCoordInputs()) {
        val uri = Uri.parse(String.format(Locale.US, "geo:%.6f,%.6f?q=%.6f,%.6f", mockLat, mockLng, mockLat, mockLng))
        safeStartActivity(Intent(Intent.ACTION_VIEW, uri), "Không tìm thấy ứng dụng bản đồ trên thiết bị.")
      }
    }
    val saveLocBtn = makeActionBtn("💾 Lưu tọa độ này", "#D97706") { saveCurrentBookmark() }
    tabMockPane.addView(mockToggleBtn)
    tabMockPane.addView(openMapsBtn)
    tabMockPane.addView(saveLocBtn)

    // --- Tab 2: Guide & Direct Android Settings Links ---
    tabGuidePane = makeCard()
    tabGuidePane.addView(TextView(this).apply {
      text = "HƯỚNG DẪN CÀI ĐẶT MOCK LOCATION"
      textSize = 14f
      setTypeface(null, Typeface.BOLD)
      setTextColor(Color.parseColor("#38BDF8"))
      setPadding(0, 0, 0, dp(8))
    })
    val steps = listOf(
      ${a}
    )
    steps.forEach { s ->
      tabGuidePane.addView(TextView(this).apply {
        text = "• " + s
        textSize = 13f
        setTextColor(Color.parseColor("#E2E8F0"))
        setPadding(0, dp(4), 0, dp(6))
      })
    }
    tabGuidePane.addView(TextView(this).apply {
      text = "LIÊN KẾT NHANH TỚI CÀI ĐẶT HỆ THỐNG:"
      textSize = 13f
      setTypeface(null, Typeface.BOLD)
      setTextColor(Color.parseColor("#38BDF8"))
      setPadding(0, dp(12), 0, dp(6))
    })
    tabGuidePane.addView(makeActionBtn("⚙ Mở Tùy chọn Nhà phát triển", "#6366F1") { openDeveloperSettings() })
    tabGuidePane.addView(makeActionBtn("📍 Mở Cài đặt Vị trí (GPS)", "#0EA5E9") {
      safeStartActivity(Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS), "Không mở được Cài đặt vị trí.")
    })
    tabGuidePane.addView(makeActionBtn("🔐 Cấp quyền Vị trí Chính xác", "#10B981") {
      requestPermissions(arrayOf(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION), 1001)
    })
    tabGuidePane.addView(makeActionBtn("🔧 Mở Cài đặt Chi tiết Ứng dụng", "#475569") {
      safeStartActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + packageName)), "Không mở được chi tiết ứng dụng.")
    })

    // --- Tab 3: Saved Bookmarks ---
    tabSavedPane = makeCard()
    tabSavedPane.addView(TextView(this).apply {
      text = "TỌA ĐỘ ĐÃ LƯU (CHẠM ĐỂ ÁP DỤNG)"
      textSize = 14f
      setTypeface(null, Typeface.BOLD)
      setTextColor(Color.parseColor("#38BDF8"))
      setPadding(0, 0, 0, dp(8))
    })
    savedContainer = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
    tabSavedPane.addView(savedContainer)

    content.addView(tabMockPane)
    content.addView(tabGuidePane)
    content.addView(tabSavedPane)
    setContentView(root)

    fun switchTab(idx: Int) {
      tabMockPane.visibility = if (idx == 0) View.VISIBLE else View.GONE
      tabGuidePane.visibility = if (idx == 1) View.VISIBLE else View.GONE
      tabSavedPane.visibility = if (idx == 2) View.VISIBLE else View.GONE
      listOf(btnT1, btnT2, btnT3).forEachIndexed { i, b ->
        b.setBackgroundDrawable(roundBg(if (i == idx) "#0EA5E9" else "#1E293B", 8))
      }
      if (idx == 2) renderSavedList()
    }
    btnT1.setOnClickListener { switchTab(0) }
    btnT2.setOnClickListener { switchTab(1) }
    btnT3.setOnClickListener { switchTab(2) }
    switchTab(0)
    refreshPermissionBanner()
    ensureDefaultBookmarks()
  }

  override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
    super.onRequestPermissionsResult(requestCode, permissions, grantResults)
    refreshPermissionBanner()
  }

  override fun onDestroy() {
    super.onDestroy()
    stopMockEngine()
  }

  private fun refreshPermissionBanner() {
    val fineGranted = checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
    permBadgeTv.text = if (fineGranted) "✓ Quyền vị trí: ĐÃ CẤP (Nhớ chọn app này trong Mock Location App)"
    else "⚠ Chưa cấp quyền GPS — chạm tab '⚙ Cài đặt & HD' để cấp quyền & bật Mock App"
  }

  private fun readCoordInputs(): Boolean {
    val la = etLat.text.toString().trim().replace(',', '.').toDoubleOrNull()
    val ln = etLng.text.toString().trim().replace(',', '.').toDoubleOrNull()
    val al = etAlt.text.toString().trim().replace(',', '.').toDoubleOrNull() ?: 12.0
    if (la == null || ln == null || la < -90 || la > 90 || ln < -180 || ln > 180) {
      Toast.makeText(this, "Tọa độ Lat [-90..90] hoặc Lng [-180..180] không hợp lệ", Toast.LENGTH_SHORT).show()
      return false
    }
    mockLat = la
    mockLng = ln
    mockAlt = al
    return true
  }

  private fun toggleMockEngine() {
    if (isMocking) {
      stopMockEngine()
    } else {
      if (!readCoordInputs()) return
      isMocking = true
      if (!pushSingleMockLocation(mockLat, mockLng, mockAlt)) {
        isMocking = false
        return
      }
      mockToggleBtn.text = "■ Dừng Giả lập GPS"
      mockToggleBtn.setBackgroundDrawable(roundBg("#EF4444", 10))
      handler.postDelayed(mockTicker, 1500)
    }
  }

  private fun stopMockEngine() {
    isMocking = false
    handler.removeCallbacks(mockTicker)
    try {
      val lm = getSystemService(Context.LOCATION_SERVICE) as LocationManager
      lm.removeTestProvider(LocationManager.GPS_PROVIDER)
    } catch (_: Exception) {}
    mockToggleBtn.text = "▶ Bắt đầu Giả lập GPS"
    mockToggleBtn.setBackgroundDrawable(roundBg("#10B981", 10))
    statusTv.text = "Đã dừng giả lập GPS."
  }

  private fun pushSingleMockLocation(lat: Double, lng: Double, alt: Double): Boolean {
    val lm = getSystemService(Context.LOCATION_SERVICE) as LocationManager
    try {
      try { lm.removeTestProvider(LocationManager.GPS_PROVIDER) } catch (_: Exception) {}
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
        val props = android.location.provider.ProviderProperties.Builder()
          .setHasAltitudeSupport(true)
          .setPowerUsage(android.location.provider.ProviderProperties.POWER_USAGE_LOW)
          .setAccuracy(android.location.provider.ProviderProperties.ACCURACY_FINE)
          .build()
        lm.addTestProvider(LocationManager.GPS_PROVIDER, props)
      } else {
        @Suppress("DEPRECATION")
        lm.addTestProvider(LocationManager.GPS_PROVIDER, false, false, false, false, true, true, true, 1, 1)
      }
      lm.setTestProviderEnabled(LocationManager.GPS_PROVIDER, true)
      val loc = Location(LocationManager.GPS_PROVIDER).apply {
        latitude = lat
        longitude = lng
        altitude = alt
        accuracy = 3.0f
        time = System.currentTimeMillis()
        elapsedRealtimeNanos = SystemClock.elapsedRealtimeNanos()
      }
      lm.setTestProviderLocation(LocationManager.GPS_PROVIDER, loc)
      statusTv.text = String.format(Locale.US, "ĐANG GIẢ LẬP LIVE\\nLat: %.6f  |  Lng: %.6f", lat, lng)
      return true
    } catch (se: SecurityException) {
      statusTv.text = "⚠ Thiết bị chưa cho phép Mock Location từ ứng dụng này!"
      AlertDialog.Builder(this)
        .setTitle("Cần chọn Ứng dụng vị trí mô phỏng")
        .setMessage("Vào Tùy chọn nhà phát triển -> 'Chọn ứng dụng vị trí mô phỏng' -> Chọn '${K(t.name)}'.")
        .setPositiveButton("Mở Cài đặt Ngay") { _, _ -> openDeveloperSettings() }
        .setNegativeButton("Đóng", null)
        .show()
      return false
    } catch (e: Exception) {
      statusTv.text = "Lỗi Mock GPS: " + (e.message ?: "unknown")
      return false
    }
  }

  private fun openDeveloperSettings() {
    try {
      startActivity(Intent(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS))
    } catch (_: Exception) {
      Toast.makeText(this, "Hãy bật Chế độ Nhà phát triển trong Giới thiệu điện thoại -> chạm Số bản dựng 7 lần.", Toast.LENGTH_LONG).show()
      safeStartActivity(Intent(Settings.ACTION_DEVICE_INFO_SETTINGS), "Hãy mở Cài đặt -> Giới thiệu điện thoại.")
    }
  }

  private fun safeStartActivity(intent: Intent, fallbackMsg: String) {
    try { startActivity(intent) } catch (_: Exception) {
      Toast.makeText(this, fallbackMsg, Toast.LENGTH_LONG).show()
    }
  }

  private fun prefs() = getSharedPreferences("mrt_gps_bookmarks", Context.MODE_PRIVATE)

  private fun ensureDefaultBookmarks() {
    val p = prefs()
    if (p.contains("list")) return
    val arr = JSONArray().apply {
      put(JSONObject().put("name", "Hồ Hoàn Kiếm — Hà Nội").put("lat", 21.028511).put("lng", 105.852020).put("alt", 12.0))
      put(JSONObject().put("name", "Bến Thành — TP.HCM").put("lat", 10.772110).put("lng", 106.698278).put("alt", 8.0))
      put(JSONObject().put("name", "Cầu Rồng — Đà Nẵng").put("lat", 16.061044).put("lng", 108.227319).put("alt", 6.0))
    }
    p.edit().putString("list", arr.toString()).apply()
  }

  private fun saveCurrentBookmark() {
    if (!readCoordInputs()) return
    val p = prefs()
    val arr = try { JSONArray(p.getString("list", "[]")) } catch (_: Exception) { JSONArray() }
    val name = etLabel.text.toString().trim().ifEmpty { "Điểm #" + (arr.length() + 1) }
    val next = JSONArray()
    next.put(JSONObject().put("name", name).put("lat", mockLat).put("lng", mockLng).put("alt", mockAlt))
    for (i in 0 until arr.length()) next.put(arr.getJSONObject(i))
    p.edit().putString("list", next.toString()).apply()
    Toast.makeText(this, "Đã lưu: " + name, Toast.LENGTH_SHORT).show()
  }

  private fun renderSavedList() {
    savedContainer.removeAllViews()
    val arr = try { JSONArray(prefs().getString("list", "[]")) } catch (_: Exception) { JSONArray() }
    for (i in 0 until arr.length()) {
      val obj = arr.getJSONObject(i)
      val name = obj.optString("name", "Location")
      val lat = obj.optDouble("lat", 0.0)
      val lng = obj.optDouble("lng", 0.0)
      val alt = obj.optDouble("alt", 12.0)
      val row = LinearLayout(this).apply {
        orientation = LinearLayout.HORIZONTAL
        setBackgroundDrawable(roundBg("#172542", 10))
        setPadding(dp(10), dp(10), dp(10), dp(10))
      }
      val info = TextView(this).apply {
        text = String.format(Locale.US, "%s\\n%.6f, %.6f", name, lat, lng)
        setTextColor(Color.WHITE)
        textSize = 13f
      }
      val btnUse = Button(this).apply {
        text = "Chọn"
        setTextColor(Color.WHITE)
        setBackgroundDrawable(roundBg("#10B981", 8))
        setOnClickListener {
          etLabel.setText(name)
          etLat.setText(String.format(Locale.US, "%.6f", lat))
          etLng.setText(String.format(Locale.US, "%.6f", lng))
          etAlt.setText(String.format(Locale.US, "%.1f", alt))
          Toast.makeText(this@MainActivity, "Đã nạp tọa độ: " + name, Toast.LENGTH_SHORT).show()
        }
      }
      val btnDel = Button(this).apply {
        text = "✕"
        setTextColor(Color.WHITE)
        setBackgroundDrawable(roundBg("#EF4444", 8))
        setOnClickListener {
          val filtered = JSONArray()
          for (j in 0 until arr.length()) if (j != i) filtered.put(arr.getJSONObject(j))
          prefs().edit().putString("list", filtered.toString()).apply()
          renderSavedList()
        }
      }
      row.addView(info, LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f))
      row.addView(btnUse, LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, dp(36)).apply { leftMargin = dp(6) })
      row.addView(btnDel, LinearLayout.LayoutParams(dp(40), dp(36)).apply { leftMargin = dp(6) })
      savedContainer.addView(row, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT).apply { bottomMargin = dp(8) })
    }
  }

  private fun makePresetBtn(label: String, lat: Double, lng: Double) = Button(this).apply {
    text = label
    textSize = 12f
    setTextColor(Color.WHITE)
    setBackgroundDrawable(roundBg("#1E293B", 8))
    setOnClickListener {
      etLabel.setText(label)
      etLat.setText(String.format(Locale.US, "%.6f", lat))
      etLng.setText(String.format(Locale.US, "%.6f", lng))
      mockLat = lat
      mockLng = lng
    }
  }

  private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()
  private fun roundBg(hex: String, radiusDp: Int) = GradientDrawable().apply {
    setColor(Color.parseColor(hex))
    cornerRadius = dp(radiusDp).toFloat()
  }
  private fun makeCard() = LinearLayout(this).apply {
    orientation = LinearLayout.VERTICAL
    setBackgroundDrawable(roundBg("#111C33", 12))
    setPadding(dp(14), dp(14), dp(14), dp(14))
  }
  private fun weightParams() = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f).apply {
    setMargins(dp(3), dp(3), dp(3), dp(3))
  }
  private fun makeTabBtn(title: String) = Button(this).apply {
    text = title
    textSize = 12.5f
    setTypeface(null, Typeface.BOLD)
    setTextColor(Color.WHITE)
    setBackgroundDrawable(roundBg("#1E293B", 8))
  }
  private fun makeMutedLabel(t: String) = TextView(this).apply {
    text = t
    textSize = 12f
    setTextColor(Color.parseColor("#94A3B8"))
    setPadding(0, dp(8), 0, dp(2))
  }
  private fun makeInput(hintTxt: String, initVal: String, isNum: Boolean) = EditText(this).apply {
    hint = hintTxt
    setText(initVal)
    setTextColor(Color.WHITE)
    setHintTextColor(Color.parseColor("#64748B"))
    setBackgroundDrawable(roundBg("#172542", 8))
    setPadding(dp(10), dp(8), dp(10), dp(8))
    if (isNum) inputType = InputType.TYPE_CLASS_NUMBER or InputType.TYPE_NUMBER_FLAG_DECIMAL or InputType.TYPE_NUMBER_FLAG_SIGNED
  }
  private fun makeActionBtn(label: String, hex: String, onClick: () -> Unit) = Button(this).apply {
    text = label
    textSize = 13.5f
    setTypeface(null, Typeface.BOLD)
    setTextColor(Color.WHITE)
    gravity = Gravity.CENTER
    setBackgroundDrawable(roundBg(hex, 10))
    layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, dp(44)).apply { topMargin = dp(8) }
    setOnClickListener { onClick() }
  }
}
`;return{manifestXml:n,stringsXml:i,mainActivityKt:s}}function Te(t){const e=`com.mrtsofthub.${t.pkgSlug}`,n=`<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <application android:label="@string/app_name">
    <activity android:name=".MainActivity" android:exported="true" android:windowSoftInputMode="adjustResize">
      <intent-filter>
        <action android:name="android.intent.action.MAIN" />
        <category android:name="android.intent.category.LAUNCHER" />
      </intent-filter>
    </activity>
  </application>
</manifest>
`,i=`<resources>
  <string name="app_name">${Y(t.name)}</string>
</resources>
`,a=K(JSON.stringify(t.presetItems.slice(0,5).map((r,l)=>({id:l+1,title:r,note:t.domain==="pos_sales"?`${(l+1)*12e4} đ`:t.tagline,done:l===0})))),s=t.guideSteps.map(r=>`"${K(r)}"`).join(`,
      `),c=`package ${e}

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.provider.Settings
import android.view.View
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import org.json.JSONArray
import org.json.JSONObject

class MainActivity : Activity() {
  private lateinit var kpiTv: TextView
  private lateinit var etTitle: EditText
  private lateinit var etNote: EditText
  private lateinit var rowsContainer: LinearLayout
  private lateinit var tabMain: LinearLayout
  private lateinit var tabGuide: LinearLayout

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)

    val root = LinearLayout(this).apply {
      orientation = LinearLayout.VERTICAL
      setBackgroundColor(Color.parseColor("#0B1120"))
      setPadding(dp(14), dp(36), dp(14), dp(14))
    }

    root.addView(TextView(this).apply {
      text = "${K(t.name)}"
      textSize = 20f
      setTypeface(null, Typeface.BOLD)
      setTextColor(Color.parseColor("#38BDF8"))
    })
    root.addView(TextView(this).apply {
      text = "${K(t.domainLabel)} • SLA ${t.warrantyMonths} tháng"
      textSize = 12.5f
      setTextColor(Color.parseColor("#94A3B8"))
      setPadding(0, dp(2), 0, dp(10))
    })

    val tabs = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; setPadding(0, 0, 0, dp(10)) }
    val bT1 = makeTabBtn("📋 Dữ liệu & Tác vụ")
    val bT2 = makeTabBtn("⚙ Hướng dẫn & Cài đặt")
    tabs.addView(bT1, LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f).apply { rightMargin = dp(4) })
    tabs.addView(bT2, LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f).apply { leftMargin = dp(4) })
    root.addView(tabs)

    val scroll = ScrollView(this)
    val content = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
    scroll.addView(content)
    root.addView(scroll, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f))

    tabMain = makeCard()
    kpiTv = TextView(this).apply {
      textSize = 13.5f
      setTypeface(null, Typeface.BOLD)
      setTextColor(Color.parseColor("#6EE7B7"))
      setPadding(0, 0, 0, dp(10))
    }
    etTitle = makeInput("${t.domain==="pos_sales"?"Tên sản phẩm / Đơn hàng...":"Tên mục / Công việc..."}")
    etNote = makeInput("${t.domain==="pos_sales"?"Giá / Số lượng / Ghi chú...":"Mô tả chi tiết..."}")
    val addBtn = makeActionBtn("+ Thêm & Lưu dữ liệu", "#0EA5E9") { addRow() }
    val shareBtn = makeActionBtn("📤 Chia sẻ / Xuất báo cáo", "#10B981") { shareSummary() }
    rowsContainer = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(0, dp(10), 0, 0) }
    tabMain.addView(kpiTv)
    tabMain.addView(etTitle)
    tabMain.addView(etNote, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT).apply { topMargin = dp(8) })
    tabMain.addView(addBtn)
    tabMain.addView(shareBtn)
    tabMain.addView(rowsContainer)

    tabGuide = makeCard()
    tabGuide.addView(TextView(this).apply {
      text = "QUY TRÌNH & TÍNH NĂNG CỐT LÕI"
      textSize = 14f
      setTypeface(null, Typeface.BOLD)
      setTextColor(Color.parseColor("#38BDF8"))
      setPadding(0, 0, 0, dp(8))
    })
    listOf(
      ${s}
    ).forEach { s ->
      tabGuide.addView(TextView(this).apply {
        text = "• " + s
        textSize = 13f
        setTextColor(Color.WHITE)
        setPadding(0, dp(4), 0, dp(6))
      })
    }
    tabGuide.addView(makeActionBtn("⚙ Mở Cài đặt Ứng dụng Android", "#6366F1") {
      try { startActivity(Intent(Settings.ACTION_SETTINGS)) } catch (_: Exception) {}
    })

    content.addView(tabMain)
    content.addView(tabGuide)
    setContentView(root)

    fun switchTab(idx: Int) {
      tabMain.visibility = if (idx == 0) View.VISIBLE else View.GONE
      tabGuide.visibility = if (idx == 1) View.VISIBLE else View.GONE
      bT1.setBackgroundDrawable(roundBg(if (idx == 0) "#0EA5E9" else "#1E293B", 8))
      bT2.setBackgroundDrawable(roundBg(if (idx == 1) "#0EA5E9" else "#1E293B", 8))
    }
    bT1.setOnClickListener { switchTab(0) }
    bT2.setOnClickListener { switchTab(1) }
    switchTab(0)
    ensureSeed()
    renderRows()
  }

  private fun prefs() = getSharedPreferences("mrt_ws_${t.pkgSlug}", Context.MODE_PRIVATE)
  private fun loadArr(): JSONArray = try { JSONArray(prefs().getString("rows", "[]")) } catch (_: Exception) { JSONArray() }
  private fun saveArr(arr: JSONArray) = prefs().edit().putString("rows", arr.toString()).apply()

  private fun ensureSeed() {
    if (prefs().contains("rows")) return
    prefs().edit().putString("rows", "${a}").apply()
  }

  private fun addRow() {
    val t = etTitle.text.toString().trim()
    if (t.isEmpty()) { Toast.makeText(this, "Vui lòng nhập tiêu đề", Toast.LENGTH_SHORT).show(); return }
    val arr = loadArr()
    val next = JSONArray()
    next.put(JSONObject().put("id", System.currentTimeMillis()).put("title", t).put("note", etNote.text.toString().trim()).put("done", false))
    for (i in 0 until arr.length()) next.put(arr.getJSONObject(i))
    saveArr(next)
    etTitle.setText("")
    etNote.setText("")
    renderRows()
  }

  private fun renderRows() {
    rowsContainer.removeAllViews()
    val arr = loadArr()
    var doneCount = 0
    for (i in 0 until arr.length()) if (arr.getJSONObject(i).optBoolean("done")) doneCount++
    kpiTv.text = "Tổng: " + arr.length() + " mục  •  Hoàn tất: " + doneCount + "  •  Đang xử lý: " + (arr.length() - doneCount)

    for (i in 0 until arr.length()) {
      val o = arr.getJSONObject(i)
      val done = o.optBoolean("done")
      val row = LinearLayout(this).apply {
        orientation = LinearLayout.HORIZONTAL
        setBackgroundDrawable(roundBg("#172542", 10))
        setPadding(dp(10), dp(10), dp(10), dp(10))
      }
      val info = TextView(this).apply {
        text = (if (done) "✓ " else "• ") + o.optString("title") + "\\n" + o.optString("note")
        setTextColor(if (done) Color.parseColor("#6EE7B7") else Color.WHITE)
        textSize = 13f
      }
      val bDone = Button(this).apply {
        text = "✓"
        setTextColor(Color.WHITE)
        setBackgroundDrawable(roundBg(if (done) "#475569" else "#10B981", 8))
        setOnClickListener {
          o.put("done", !done)
          saveArr(arr)
          renderRows()
        }
      }
      val bDel = Button(this).apply {
        text = "✕"
        setTextColor(Color.WHITE)
        setBackgroundDrawable(roundBg("#EF4444", 8))
        setOnClickListener {
          val nArr = JSONArray()
          for (j in 0 until arr.length()) if (j != i) nArr.put(arr.getJSONObject(j))
          saveArr(nArr)
          renderRows()
        }
      }
      row.addView(info, LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f))
      row.addView(bDone, LinearLayout.LayoutParams(dp(42), dp(38)).apply { leftMargin = dp(6) })
      row.addView(bDel, LinearLayout.LayoutParams(dp(42), dp(38)).apply { leftMargin = dp(6) })
      rowsContainer.addView(row, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT).apply { bottomMargin = dp(8) })
    }
  }

  private fun shareSummary() {
    val arr = loadArr()
    val sb = StringBuilder("${K(t.name)}\\n")
    for (i in 0 until arr.length()) {
      val o = arr.getJSONObject(i)
      sb.append("- ").append(if (o.optBoolean("done")) "[x] " else "[ ] ").append(o.optString("title")).append("\\n")
    }
    val intent = Intent(Intent.ACTION_SEND).apply {
      type = "text/plain"
      putExtra(Intent.EXTRA_TEXT, sb.toString())
    }
    startActivity(Intent.createChooser(intent, "Chia sẻ dữ liệu"))
  }

  private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()
  private fun roundBg(hex: String, r: Int) = GradientDrawable().apply { setColor(Color.parseColor(hex)); cornerRadius = dp(r).toFloat() }
  private fun makeCard() = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setBackgroundDrawable(roundBg("#111C33", 12)); setPadding(dp(14), dp(14), dp(14), dp(14)) }
  private fun makeTabBtn(t: String) = Button(this).apply { text = t; setTextColor(Color.WHITE); textSize = 12.5f; setBackgroundDrawable(roundBg("#1E293B", 8)) }
  private fun makeInput(h: String) = EditText(this).apply { hint = h; setTextColor(Color.WHITE); setHintTextColor(Color.parseColor("#64748B")); setBackgroundDrawable(roundBg("#172542", 8)); setPadding(dp(10), dp(8), dp(10), dp(8)) }
  private fun makeActionBtn(t: String, hex: String, fn: () -> Unit) = Button(this).apply {
    text = t; setTextColor(Color.WHITE); textSize = 13f; setBackgroundDrawable(roundBg(hex, 10))
    layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, dp(42)).apply { topMargin = dp(8) }
    setOnClickListener { fn() }
  }
}
`;return{manifestXml:n,stringsXml:i,mainActivityKt:c}}function Se(t){const e=`com.mrtsofthub.${t.pkgSlug}`,n=t.requirementFlags||{},i=!!n.contacts,a=!!n.customizable,s=t.theme==="light"?"light":"dark",c=t.accentColor||"#38BDF8",r=`<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <application android:label="@string/app_name">
    <activity android:name=".MainActivity" android:exported="true" android:windowSoftInputMode="adjustResize">
      <intent-filter>
        <action android:name="android.intent.action.MAIN" />
        <category android:name="android.intent.category.LAUNCHER" />
      </intent-filter>
    </activity>
  </application>
</manifest>
`,l=`<resources>
  <string name="app_name">${Y(t.name)}</string>
</resources>
`,o=i?`
  private fun buildContactsPane(): LinearLayout {
    val card = makeCard()
    etSearch = makeInput("Tìm tên hoặc số...")
    etSearch.addTextChangedListener(object : TextWatcher {
      override fun afterTextChanged(s: Editable?) { renderContacts() }
      override fun beforeTextChanged(s: CharSequence?, st: Int, c: Int, a: Int) {}
      override fun onTextChanged(s: CharSequence?, st: Int, b: Int, c: Int) {}
    })
    card.addView(etSearch)
    contactsContainer = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
    card.addView(contactsContainer, LinearLayout.LayoutParams(MP, WC).apply { topMargin = dp(8) })
    etCtName = makeInput("Tên liên hệ mới")
    etCtNum = makeInput("Số điện thoại").apply { inputType = InputType.TYPE_CLASS_PHONE }
    card.addView(etCtName, LinearLayout.LayoutParams(MP, WC).apply { topMargin = dp(8) })
    card.addView(etCtNum, LinearLayout.LayoutParams(MP, WC).apply { topMargin = dp(6) })
    card.addView(makeActionBtn("+ Lưu vào danh bạ", "#0EA5E9") { addContact() })
    return card
  }

  private fun loadContacts(): JSONArray {
    val raw = prefs().getString("contacts", null)
    if (raw != null) return try { JSONArray(raw) } catch (_: Exception) { JSONArray() }
    val seed = JSONArray()
    seed.put(JSONObject().put("n", "Hỗ trợ Kỹ thuật").put("p", "0901234567"))
    seed.put(JSONObject().put("n", "Khách hàng VIP").put("p", "0988777666"))
    seed.put(JSONObject().put("n", "Cấp cứu").put("p", "115"))
    return seed
  }

  private fun saveContacts(arr: JSONArray) = prefs().edit().putString("contacts", arr.toString()).apply()

  private fun addContact() {
    val n = etCtName.text.toString().trim()
    val p = etCtNum.text.toString().trim()
    if (n.isEmpty() || p.isEmpty()) { Toast.makeText(this, "Nhập tên và số điện thoại", Toast.LENGTH_SHORT).show(); return }
    val arr = loadContacts()
    val next = JSONArray()
    next.put(JSONObject().put("n", n).put("p", p))
    for (i in 0 until arr.length()) next.put(arr.getJSONObject(i))
    saveContacts(next)
    etCtName.setText("")
    etCtNum.setText("")
    renderContacts()
  }

  private fun renderContacts() {
    contactsContainer.removeAllViews()
    val q = etSearch.text.toString().trim().lowercase()
    val arr = loadContacts()
    for (i in 0 until arr.length()) {
      val o = arr.getJSONObject(i)
      val n = o.optString("n")
      val p = o.optString("p")
      if (q.isNotEmpty() && !(n + " " + p).lowercase().contains(q)) continue
      val row = LinearLayout(this).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER_VERTICAL
        setBackgroundDrawable(roundBg(cSub, 10))
        setPadding(dp(10), dp(8), dp(10), dp(8))
      }
      val info = TextView(this).apply {
        text = n + "\\n" + p
        textSize = 13.5f
        setTextColor(Color.parseColor(cTxt))
      }
      val bCall = Button(this).apply {
        text = "📞"
        setTextColor(Color.WHITE)
        setBackgroundDrawable(roundBg("#10B981", 8))
        setOnClickListener { etPhone.setText(p); startDial(p) }
      }
      val bDel = Button(this).apply {
        text = "✕"
        setTextColor(Color.WHITE)
        setBackgroundDrawable(roundBg("#EF4444", 8))
        setOnClickListener {
          val nArr = JSONArray()
          for (j in 0 until arr.length()) if (j != i) nArr.put(arr.getJSONObject(j))
          saveContacts(nArr)
          renderContacts()
        }
      }
      row.addView(info, LinearLayout.LayoutParams(0, WC, 1f))
      row.addView(bCall, LinearLayout.LayoutParams(dp(46), dp(40)).apply { leftMargin = dp(6) })
      row.addView(bDel, LinearLayout.LayoutParams(dp(46), dp(40)).apply { leftMargin = dp(6) })
      contactsContainer.addView(row, LinearLayout.LayoutParams(MP, WC).apply { bottomMargin = dp(6) })
    }
    if (contactsContainer.childCount == 0) {
      contactsContainer.addView(TextView(this).apply { text = "Không có liên hệ phù hợp."; setTextColor(Color.parseColor("#64748B")) })
    }
  }
`:"",d=a?`
  private fun buildCustomPane(): LinearLayout {
    val card = makeCard()
    card.addView(sectionTitle("Chủ đề"))
    val rowTheme = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
    val bDark = makeActionBtn("🌙 Tối", "#334155") { setThemePref("dark") }
    val bLight = makeActionBtn("☀ Sáng", "#F59E0B") { setThemePref("light") }
    rowTheme.addView(bDark, LinearLayout.LayoutParams(0, dp(44), 1f).apply { rightMargin = dp(6) })
    rowTheme.addView(bLight, LinearLayout.LayoutParams(0, dp(44), 1f))
    card.addView(rowTheme)
    card.addView(sectionTitle("Màu nhấn"))
    val rowAcc = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
    listOf("#38BDF8", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6").forEach { hex ->
      val sw = Button(this).apply {
        setBackgroundDrawable(roundBg(hex, 20))
        setOnClickListener { prefs().edit().putString("accent", hex).putInt("tab", tabIndex).apply(); recreate() }
      }
      rowAcc.addView(sw, LinearLayout.LayoutParams(dp(44), dp(44)).apply { rightMargin = dp(8) })
    }
    card.addView(rowAcc)
    card.addView(sectionTitle("Cỡ chữ phím"))
    val seek = SeekBar(this).apply {
      max = 13
      progress = (keySize - 13f).toInt().coerceIn(0, 13)
      setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
        override fun onProgressChanged(sb: SeekBar?, p: Int, fromUser: Boolean) {
          keySize = 13f + p
          for (b in keypadButtons) b.textSize = keySize
          prefs().edit().putFloat("keysize", keySize).apply()
        }
        override fun onStartTrackingTouch(sb: SeekBar?) {}
        override fun onStopTrackingTouch(sb: SeekBar?) {}
      })
    }
    card.addView(seek)
    return card
  }

  private fun setThemePref(t: String) {
    prefs().edit().putString("theme", t).putInt("tab", tabIndex).apply()
    recreate()
  }

  private fun sectionTitle(t: String) = TextView(this).apply {
    text = t
    textSize = 12f
    setTypeface(null, Typeface.BOLD)
    setTextColor(Color.parseColor("#94A3B8"))
    setPadding(0, dp(12), 0, dp(6))
  }
`:"",u=`package ${e}

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Bundle
import android.text.Editable
import android.text.InputType
import android.text.TextWatcher
import android.view.Gravity
import android.view.View
import android.widget.*
import org.json.JSONArray
import org.json.JSONObject

class MainActivity : Activity() {
  private val MP = LinearLayout.LayoutParams.MATCH_PARENT
  private val WC = LinearLayout.LayoutParams.WRAP_CONTENT

  private lateinit var tvDisplay: TextView
  private lateinit var etPhone: EditText
  private lateinit var tvCallStatus: TextView
  private lateinit var historyContainer: LinearLayout
  private lateinit var contactsContainer: LinearLayout
  private lateinit var etSearch: EditText
  private lateinit var etCtName: EditText
  private lateinit var etCtNum: EditText
  private val keypadButtons = ArrayList<Button>()
  private val panes = ArrayList<LinearLayout>()
  private val tabButtons = ArrayList<Button>()
  private var tabIndex = 0

  private var acc = 0.0
  private var op = ""
  private var fresh = true

  private var cBg = "#0B1120"
  private var cCard = "#111C33"
  private var cSub = "#172542"
  private var cTxt = "#FFFFFF"
  private var cAccent = "${c}"
  private var keySize = 17f

  private fun loadTheme() {
    val light = prefs().getString("theme", "${s}") == "light"
    cBg = if (light) "#F1F5F9" else "#0B1120"
    cCard = if (light) "#FFFFFF" else "#111C33"
    cSub = if (light) "#E2E8F0" else "#172542"
    cTxt = if (light) "#0F172A" else "#FFFFFF"
    cAccent = prefs().getString("accent", "${c}") ?: "${c}"
    keySize = prefs().getFloat("keysize", 17f)
  }

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    loadTheme()

    val root = LinearLayout(this).apply {
      orientation = LinearLayout.VERTICAL
      setBackgroundColor(Color.parseColor(cBg))
      setPadding(dp(14), dp(14), dp(14), dp(14))
    }
    root.addView(TextView(this).apply {
      text = "${K(t.name)}"
      textSize = 20f
      setTypeface(null, Typeface.BOLD)
      setTextColor(Color.parseColor(cAccent))
    })
    root.addView(TextView(this).apply {
      text = "Máy tính cơ bản + Bàn phím quay số${i?" + Danh bạ":""}${a?" + Giao diện tùy chỉnh":""} (v${t.revisionNumber||1})"
      textSize = 12f
      setTextColor(Color.parseColor("#64748B"))
      setPadding(0, dp(2), 0, dp(10))
    })

    val tabScroll = HorizontalScrollView(this)
    val tabRow = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
    tabScroll.addView(tabRow)
    root.addView(tabScroll, LinearLayout.LayoutParams(MP, WC).apply { bottomMargin = dp(10) })

    val scroll = ScrollView(this)
    val content = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
    scroll.addView(content)
    root.addView(scroll, LinearLayout.LayoutParams(MP, 0, 1f))

    val names = ArrayList<String>()
    panes.add(buildCalcPane()); names.add("🧮 Máy tính")
    panes.add(buildDialPane()); names.add("📞 Quay số")
${i?'    panes.add(buildContactsPane()); names.add("👥 Danh bạ")':""}
${a?'    panes.add(buildCustomPane()); names.add("🎨 Tùy chỉnh")':""}
    for (i in panes.indices) {
      val b = makeTabBtn(names[i])
      b.setOnClickListener { switchTab(i) }
      tabRow.addView(b, LinearLayout.LayoutParams(WC, dp(40)).apply { rightMargin = dp(6) })
      tabButtons.add(b)
      content.addView(panes[i])
    }
    setContentView(root)
    switchTab(prefs().getInt("tab", 0).coerceIn(0, panes.size - 1))
    renderHistory()
${i?"    renderContacts()":""}
  }

  private fun switchTab(idx: Int) {
    tabIndex = idx
    for (i in panes.indices) {
      panes[i].visibility = if (i == idx) View.VISIBLE else View.GONE
      tabButtons[i].setBackgroundDrawable(roundBg(if (i == idx) cAccent else "#1E293B", 8))
    }
  }

  private fun buildCalcPane(): LinearLayout {
    val card = makeCard()
    tvDisplay = TextView(this).apply {
      text = "0"
      textSize = 28f
      gravity = Gravity.END or Gravity.CENTER_VERTICAL
      setTypeface(Typeface.MONOSPACE, Typeface.BOLD)
      setTextColor(Color.parseColor(cTxt))
      setBackgroundDrawable(roundBg(cSub, 10))
      setPadding(dp(14), dp(14), dp(14), dp(14))
    }
    card.addView(tvDisplay, LinearLayout.LayoutParams(MP, dp(68)).apply { bottomMargin = dp(10) })
    val rows = listOf(
      listOf("C", "⌫", "%", "/"),
      listOf("7", "8", "9", "*"),
      listOf("4", "5", "6", "-"),
      listOf("1", "2", "3", "+"),
      listOf("0", ".", "📞", "=")
    )
    rows.forEach { rowKeys ->
      val rLayout = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
      rowKeys.forEach { k ->
        val hex = when (k) {
          "=" -> "#10B981"
          "📞" -> "#0EA5E9"
          "C", "⌫" -> "#475569"
          "+", "-", "*", "/", "%" -> "#334155"
          else -> "#1E293B"
        }
        val b = Button(this).apply {
          text = k
          textSize = keySize
          setTextColor(Color.WHITE)
          setBackgroundDrawable(roundBg(hex, 8))
          setOnClickListener { onCalcKey(k) }
        }
        keypadButtons.add(b)
        rLayout.addView(b, LinearLayout.LayoutParams(0, dp(52), 1f).apply { setMargins(dp(3), dp(3), dp(3), dp(3)) })
      }
      card.addView(rLayout)
    }
    return card
  }

  private fun buildDialPane(): LinearLayout {
    val card = makeCard()
    etPhone = makeInput("Nhập số điện thoại...").apply {
      setText("0901234567")
      inputType = InputType.TYPE_CLASS_PHONE
      textSize = 20f
    }
    card.addView(etPhone)
    val digits = listOf(
      listOf("1", "2", "3"),
      listOf("4", "5", "6"),
      listOf("7", "8", "9"),
      listOf("*", "0", "#")
    )
    digits.forEach { rowKeys ->
      val r = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
      rowKeys.forEach { k ->
        val b = Button(this).apply {
          text = k
          textSize = 18f
          setTextColor(Color.WHITE)
          setBackgroundDrawable(roundBg("#1E293B", 10))
          setOnClickListener { etPhone.append(k) }
        }
        r.addView(b, LinearLayout.LayoutParams(0, dp(50), 1f).apply { setMargins(dp(3), dp(3), dp(3), dp(3)) })
      }
      card.addView(r)
    }
    card.addView(makeActionBtn("⌫ Xóa 1 số", "#475569") {
      val s = etPhone.text.toString()
      if (s.isNotEmpty()) etPhone.setText(s.dropLast(1))
    })
    card.addView(makeActionBtn("📞 Quay số & Gọi ngay", "#10B981") { startDial(etPhone.text.toString()) })
    card.addView(makeActionBtn("🚑 Gọi nhanh 115", "#D97706") { etPhone.setText("115"); startDial("115") })
    tvCallStatus = TextView(this).apply {
      text = "Nhấn Quay số để mở trình gọi điện hệ thống."
      textSize = 12.5f
      setTextColor(Color.parseColor(cAccent))
      setPadding(0, dp(10), 0, dp(8))
    }
    card.addView(tvCallStatus)
    historyContainer = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
    card.addView(historyContainer)
    return card
  }
${o}${d}
  private fun onCalcKey(k: String) {
    if (k == "📞") {
      val digits = tvDisplay.text.toString().replace(".", "")
      etPhone.setText(digits)
      switchTab(1)
      startDial(digits)
      return
    }
    if (k == "C") { tvDisplay.text = "0"; acc = 0.0; op = ""; fresh = true; return }
    if (k == "⌫") {
      val s = tvDisplay.text.toString()
      tvDisplay.text = if (s.length > 1) s.dropLast(1) else "0"
      return
    }
    if (k == "%") {
      val v = tvDisplay.text.toString().toDoubleOrNull() ?: 0.0
      tvDisplay.text = (v / 100.0).toString().removeSuffix(".0")
      return
    }
    if (k in listOf("+", "-", "*", "/")) {
      acc = tvDisplay.text.toString().toDoubleOrNull() ?: 0.0
      op = k; fresh = true; return
    }
    if (k == "=") {
      val rhs = tvDisplay.text.toString().toDoubleOrNull() ?: return
      val res = when (op) {
        "+" -> acc + rhs
        "-" -> acc - rhs
        "*" -> acc * rhs
        "/" -> if (rhs == 0.0) 0.0 else acc / rhs
        else -> rhs
      }
      tvDisplay.text = res.toString().removeSuffix(".0")
      op = ""; fresh = true
      return
    }
    if (fresh) {
      tvDisplay.text = if (k == ".") "0." else k
      fresh = false
    } else if (!(k == "." && tvDisplay.text.toString().contains("."))) {
      tvDisplay.text = tvDisplay.text.toString() + k
    }
  }

  private fun startDial(raw: String) {
    val clean = raw.filter { it.isDigit() || it in "+*#" }
    if (clean.isEmpty()) {
      Toast.makeText(this, "Nhập số điện thoại hợp lệ", Toast.LENGTH_SHORT).show()
      return
    }
    saveCall(clean)
    renderHistory()
    tvCallStatus.text = "Đang chuyển số " + clean + " tới trình gọi điện..."
    try {
      startActivity(Intent(Intent.ACTION_DIAL, Uri.parse("tel:" + clean)))
    } catch (e: Exception) {
      Toast.makeText(this, "Không mở được trình gọi: " + e.message, Toast.LENGTH_LONG).show()
    }
  }

  private fun prefs() = getSharedPreferences("mrt_calc_${t.pkgSlug}", Context.MODE_PRIVATE)
  private fun saveCall(num: String) {
    val arr = try { JSONArray(prefs().getString("calls", "[]")) } catch (_: Exception) { JSONArray() }
    val next = JSONArray()
    next.put(JSONObject().put("num", num).put("ts", System.currentTimeMillis()))
    for (i in 0 until minOf(arr.length(), 15)) next.put(arr.getJSONObject(i))
    prefs().edit().putString("calls", next.toString()).apply()
  }

  private fun renderHistory() {
    historyContainer.removeAllViews()
    val arr = try { JSONArray(prefs().getString("calls", "[]")) } catch (_: Exception) { JSONArray() }
    for (i in 0 until arr.length()) {
      val num = arr.getJSONObject(i).optString("num")
      val tv = TextView(this).apply {
        text = "📞 " + num + " (Chạm để gọi lại)"
        textSize = 13.5f
        setTextColor(Color.parseColor(cTxt))
        setBackgroundDrawable(roundBg(cSub, 8))
        setPadding(dp(10), dp(10), dp(10), dp(10))
        setOnClickListener { etPhone.setText(num); startDial(num) }
      }
      historyContainer.addView(tv, LinearLayout.LayoutParams(MP, WC).apply { bottomMargin = dp(6) })
    }
  }

  private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()
  private fun roundBg(hex: String, r: Int) = GradientDrawable().apply { setColor(Color.parseColor(hex)); cornerRadius = dp(r).toFloat() }
  private fun makeCard() = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setBackgroundDrawable(roundBg(cCard, 12)); setPadding(dp(14), dp(14), dp(14), dp(14)) }
  private fun makeTabBtn(t: String) = Button(this).apply { text = t; setTextColor(Color.WHITE); textSize = 12.5f; setBackgroundDrawable(roundBg("#1E293B", 8)) }
  private fun makeInput(h: String) = EditText(this).apply {
    hint = h; setTextColor(Color.parseColor(cTxt)); setHintTextColor(Color.parseColor("#64748B"))
    setBackgroundDrawable(roundBg(cSub, 8)); setPadding(dp(10), dp(8), dp(10), dp(8))
  }
  private fun makeActionBtn(t: String, hex: String, fn: () -> Unit) = Button(this).apply {
    text = t; setTextColor(Color.WHITE); textSize = 13.5f; setBackgroundDrawable(roundBg(hex, 10))
    layoutParams = LinearLayout.LayoutParams(MP, dp(44)).apply { topMargin = dp(8) }
    setOnClickListener { fn() }
  }
}
`;return{manifestXml:r,stringsXml:l,mainActivityKt:u}}function Le(t){return t.domain==="gps_mock"?ke(t):t.domain==="calculator_dialer"?Se(t):Te(t)}function Ae(t){const e=Y(t.name),n=Y(t.description),i=`com.mrtsofthub.${t.pkgSlug}`,a=`* { box-sizing: border-box; }
body { font-family: 'Segoe UI', system-ui, sans-serif; background: #0b1120; color: #f8fafc; margin: 0; padding: 24px; }
.app-shell { max-width: 1020px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
.card { background: #111c33; border: 1px solid rgba(56,189,248,0.28); border-radius: 14px; padding: 18px; }
.badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: rgba(56,189,248,0.18); color: #7dd3fc; font-size: 11px; font-weight: 700; }
h1 { margin: 8px 0 4px; font-size: 22px; }
.muted { color: #94a3b8; font-size: 13px; margin: 0; }
.grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }
.row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; align-items: center; }
input, button, select { font: inherit; padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.3); background: #172542; color: #f8fafc; }
button { background: #0ea5e9; border: none; font-weight: 700; cursor: pointer; }
button.good { background: #10b981; }
button.warn { background: #d97706; }
button.sec { background: #334155; }
.item { display: flex; justify-content: space-between; align-items: center; gap: 10px; background: #172542; padding: 10px 12px; border-radius: 10px; margin-top: 8px; }
iframe { width: 100%; height: 280px; border: 1px solid rgba(56,189,248,0.25); border-radius: 10px; background: #0f172a; }
code { background: #020617; padding: 6px 10px; border-radius: 6px; display: block; margin-top: 6px; font-size: 12px; color: #6ee7b7; overflow-x: auto; }
`;if(t.domain==="gps_mock"){const l=`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${e} — GPS Mock & Settings Web</title>
  <link rel="stylesheet" href="./styles.css" />
</head>
<body>
  <main class="app-shell">
    <header class="card">
      <span class="badge">MRT SOFT HUB • GPS MOCK SUITE</span>
      <h1>${e}</h1>
      <p class="muted">${n}</p>
    </header>
    <section class="grid-2">
      <div class="card">
        <h3>📍 Chọn & Giả lập Tọa độ</h3>
        <div class="row" id="city-presets"></div>
        <div class="row">
          <input id="in-label" type="text" placeholder="Tên địa điểm..." value="Hồ Hoàn Kiếm — Hà Nội" style="flex:1" />
        </div>
        <div class="row">
          <input id="in-lat" type="text" value="21.028511" placeholder="Latitude" style="flex:1" />
          <input id="in-lng" type="text" value="105.852020" placeholder="Longitude" style="flex:1" />
        </div>
        <div class="row">
          <button id="btn-apply" class="good">▶ Cập nhật Bản đồ & Tọa độ</button>
          <button id="btn-save" class="warn">💾 Lưu tọa độ</button>
          <button id="btn-gpx" class="sec">⬇ Xuất .GPX</button>
        </div>
        <p id="mock-status" class="muted" style="margin-top:10px;color:#6ee7b7;"></p>
      </div>
      <div class="card">
        <h3>🗺 Xem trước Bản đồ</h3>
        <iframe id="map-frame" title="OpenStreetMap Preview"></iframe>
      </div>
    </section>
    <section class="grid-2">
      <div class="card">
        <h3>⚙ Hướng dẫn Cài đặt & Lệnh ADB nhanh</h3>
        <ol style="padding-left:18px;line-height:1.65;color:#cbd5e1;font-size:13px;">
          ${t.guideSteps.map(d=>`<li>${Y(d)}</li>`).join("")}
        </ol>
        <p class="muted">Lệnh ADB mở trực tiếp Tùy chọn nhà phát triển & cấp Mock Location:</p>
        <code id="adb-cmd">adb shell am start -a android.settings.APPLICATION_DEVELOPMENT_SETTINGS &amp;&amp; adb shell appops set ${i} android:mock_location allow</code>
        <div class="row">
          <button id="btn-copy-adb">📋 Copy lệnh ADB</button>
          <a href="https://maps.google.com/?q=21.028511,105.852020" id="gmaps-link" target="_blank" rel="noopener" style="color:#38bdf8;font-size:13px;font-weight:700;">Mở Google Maps ↗</a>
        </div>
      </div>
      <div class="card">
        <h3>💾 Tọa độ đã lưu</h3>
        <div id="saved-list"></div>
      </div>
    </section>
  </main>
  <script type="module" src="./app.js"><\/script>
</body>
</html>
`,o=`const KEY = 'mrt_gps_web_${t.slug}';
const PRESETS = [
  ['Hà Nội', 21.028511, 105.852020],
  ['TP.HCM', 10.772110, 106.698278],
  ['Đà Nẵng', 16.061044, 108.227319],
  ['Tokyo', 35.676192, 139.650311],
  ['New York', 40.712776, -74.005974],
];
let saved = [];
try { saved = JSON.parse(localStorage.getItem(KEY) || 'null') || PRESETS.slice(0, 3).map(([name, lat, lng]) => ({ name, lat, lng })); } catch { saved = []; }

const latEl = document.getElementById('in-lat');
const lngEl = document.getElementById('in-lng');
const lblEl = document.getElementById('in-label');
const mapFrame = document.getElementById('map-frame');
const statusEl = document.getElementById('mock-status');
const listEl = document.getElementById('saved-list');
const gmapsLink = document.getElementById('gmaps-link');

function updateMap() {
  const lat = Number(String(latEl.value).replace(',', '.'));
  const lng = Number(String(lngEl.value).replace(',', '.'));
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
  const d = 0.015;
  mapFrame.src = \`https://www.openstreetmap.org/export/embed.html?bbox=\${lng - d}%2C\${lat - d}%2C\${lng + d}%2C\${lat + d}&layer=mapnik&marker=\${lat}%2C\${lng}\`;
  gmapsLink.href = \`https://www.google.com/maps?q=\${lat.toFixed(6)},\${lng.toFixed(6)}\`;
  statusEl.textContent = \`Tọa độ đang chọn: \${lat.toFixed(6)}, \${lng.toFixed(6)} (\${lblEl.value})\`;
}

function renderSaved() {
  listEl.innerHTML = saved.map((s, idx) => \`
    <div class="item">
      <div><strong>\${s.name}</strong><div class="muted">\${Number(s.lat).toFixed(6)}, \${Number(s.lng).toFixed(6)}</div></div>
      <div class="row" style="margin:0"><button type="button" data-use="\${idx}" class="good">Chọn</button><button type="button" data-del="\${idx}" class="sec">✕</button></div>
    </div>\`).join('') || '<p class="muted">Chưa có tọa độ lưu.</p>';
  listEl.querySelectorAll('[data-use]').forEach((b) => b.addEventListener('click', () => {
    const it = saved[Number(b.dataset.use)];
    lblEl.value = it.name; latEl.value = it.lat; lngEl.value = it.lng; updateMap();
  }));
  listEl.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    saved.splice(Number(b.dataset.del), 1);
    localStorage.setItem(KEY, JSON.stringify(saved));
    renderSaved();
  }));
}

const presetsWrap = document.getElementById('city-presets');
PRESETS.forEach(([name, lat, lng]) => {
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'sec'; btn.textContent = name;
  btn.addEventListener('click', () => { lblEl.value = name; latEl.value = lat; lngEl.value = lng; updateMap(); });
  presetsWrap.appendChild(btn);
});

document.getElementById('btn-apply').addEventListener('click', updateMap);
document.getElementById('btn-save').addEventListener('click', () => {
  const lat = Number(String(latEl.value).replace(',', '.'));
  const lng = Number(String(lngEl.value).replace(',', '.'));
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
  saved.unshift({ name: lblEl.value.trim() || 'Điểm mới', lat, lng });
  localStorage.setItem(KEY, JSON.stringify(saved));
  renderSaved(); updateMap();
});
document.getElementById('btn-gpx').addEventListener('click', () => {
  const gpx = \`<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1">\${saved.map(s => \`<wpt lat="\${s.lat}" lon="\${s.lng}"><name>\${s.name}</name></wpt>\`).join('')}</gpx>\`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([gpx], { type: 'application/gpx+xml' }));
  a.download = '${t.slug}-locations.gpx';
  a.click();
});
document.getElementById('btn-copy-adb').addEventListener('click', () => {
  navigator.clipboard?.writeText(document.getElementById('adb-cmd').textContent || '');
  statusEl.textContent = '✓ Đã copy lệnh ADB vào clipboard.';
});

updateMap();
renderSaved();
`;return{indexHtml:l,stylesCss:a,appJs:o}}const s=t.presetItems.slice(0,4).map((l,o)=>({id:`REC-${101+o}`,title:l,note:t.tagline,done:o===0})),c=`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${e}</title>
  <link rel="stylesheet" href="./styles.css" />
</head>
<body>
  <main class="app-shell">
    <header class="card">
      <span class="badge">MRT SOFT HUB • ${Y(t.domainLabel.toUpperCase())}</span>
      <h1>${e}</h1>
      <p class="muted">${n}</p>
    </header>
    <section class="grid-2">
      <div class="card">
        <h3>📋 Quản lý dữ liệu</h3>
        <div class="row">
          <input id="in-search" type="search" placeholder="Tìm nhanh..." style="flex:1" />
          <button id="btn-csv" class="sec">⬇ Xuất CSV</button>
        </div>
        <form id="add-form" class="row">
          <input id="in-title" type="text" placeholder="Tên mục / đơn hàng / công việc..." required style="flex:1" />
          <input id="in-note" type="text" placeholder="Ghi chú..." style="flex:1" />
          <button type="submit" class="good">+ Thêm</button>
        </form>
        <p id="kpi-txt" class="muted" style="margin-top:8px;color:#6ee7b7;"></p>
        <div id="rows-list"></div>
      </div>
      <div class="card">
        <h3>✅ Quy trình & Yêu cầu</h3>
        <ul style="padding-left:18px;line-height:1.7;color:#cbd5e1;font-size:13px;">
          ${t.guideSteps.map(l=>`<li>${Y(l)}</li>`).join("")}
        </ul>
      </div>
    </section>
  </main>
  <script type="module" src="./app.js"><\/script>
</body>
</html>
`,r=`const KEY = 'mrt_web_app_${t.slug}';
let rows = [];
try { rows = JSON.parse(localStorage.getItem(KEY) || 'null') || ${JSON.stringify(s)}; } catch { rows = []; }
const listEl = document.getElementById('rows-list');
const searchEl = document.getElementById('in-search');
const kpiEl = document.getElementById('kpi-txt');

function save() { try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch {} }
function render() {
  const q = (searchEl.value || '').trim().toLowerCase();
  const filtered = rows.filter((r) => !q || (r.title + ' ' + r.note).toLowerCase().includes(q));
  const done = rows.filter((r) => r.done).length;
  kpiEl.textContent = \`Tổng: \${rows.length}  •  Hoàn tất: \${done}  •  Đang xử lý: \${rows.length - done}\`;
  listEl.innerHTML = filtered.map((r) => \`
    <div class="item">
      <div><strong>\${r.title}</strong><div class="muted">\${r.id} • \${r.note || '—'}</div></div>
      <div class="row" style="margin:0">
        <button type="button" data-tog="\${r.id}" class="\${r.done ? 'sec' : 'good'}">\${r.done ? '✓ Xong' : 'Xử lý'}</button>
        <button type="button" data-del="\${r.id}" class="warn">✕</button>
      </div>
    </div>\`).join('') || '<p class="muted">Chưa có dữ liệu.</p>';
  listEl.querySelectorAll('[data-tog]').forEach((b) => b.addEventListener('click', () => {
    const it = rows.find((x) => x.id === b.dataset.tog);
    if (it) { it.done = !it.done; save(); render(); }
  }));
  listEl.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    rows = rows.filter((x) => x.id !== b.dataset.del);
    save(); render();
  }));
}

document.getElementById('add-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('in-title').value.trim();
  const note = document.getElementById('in-note').value.trim();
  if (!title) return;
  rows.unshift({ id: 'REC-' + (100 + rows.length + 1), title, note, done: false });
  document.getElementById('in-title').value = '';
  document.getElementById('in-note').value = '';
  save(); render();
});
searchEl.addEventListener('input', render);
document.getElementById('btn-csv').addEventListener('click', () => {
  const csv = 'ID,Title,Note,Done\\n' + rows.map((r) => [r.id, r.title, r.note, r.done].map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  a.download = '${t.slug}-data.csv';
  a.click();
});
render();
`;return{indexHtml:c,stylesCss:a,appJs:r}}function bt(t,e=null){return re(t,e)}var J={};const _e=Ht(Gt),F=h.resolve(process.cwd(),"projects"),st=J.MRT_APK_START_EXE||h.resolve(process.cwd(),"ApkStart","ApkStart.exe"),lt=J.MRT_LOCAL_ONLY!=="0",Pe="Chế độ CHỈ LOCALHOST đang bật: đã ngắt mọi kết nối GitHub (push, Cloud Build, Releases). Build & test hoàn toàn trên máy này.";function _t(){if(lt){const t=new Error(Pe);throw t.statusCode=403,t}}function pt(t){return(t||"mrt-app").replace(/[đĐ]/g,"d").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase().slice(0,36)||"mrt-app"}function vt(t){const e=t.split(/[^a-zA-Z0-9]+/).filter(Boolean).map(n=>n.charAt(0).toUpperCase()+n.slice(1)).join("");return e?/^[0-9]/.test(e)?`App${e}`:e:"MrtApp"}function R(t,e=F){const n=String(t||"").trim().toLowerCase();if(!/^[a-z0-9][a-z0-9-_]{0,60}$/.test(n))throw new Error(`Slug dự án không hợp lệ: ${t}`);const i=h.resolve(e),a=h.resolve(i,n);if(!a.startsWith(i+h.sep))throw new Error("Đường dẫn dự án nằm ngoài thư mục cho phép.");return{root:i,target:a,slug:n}}async function L(t,e,n=process.cwd(),i=12e4){try{const a=process.platform==="win32"&&/\.(bat|cmd)$/i.test(t),s=a?"cmd.exe":t,c=a?["/c",t,...e]:e,{stdout:r,stderr:l}=await _e(s,c,{cwd:n,timeout:i,windowsHide:!0,maxBuffer:8*1024*1024});return{ok:!0,stdout:r.trim(),stderr:l.trim()}}catch(a){return{ok:!1,stdout:(a.stdout||"").toString().trim(),stderr:(a.stderr||a.message||"").toString().trim()}}}async function T(t){try{return await b.access(t),!0}catch{return!1}}async function Pt(){if((await L("gradle",["--version"],process.cwd(),15e3)).ok)return"gradle";const e=J.USERPROFILE||J.HOME||"";if(!e)return null;const n=h.join(e,".gradle","wrapper","dists");if(!await T(n))return null;let i=[];try{i=await b.readdir(n,{withFileTypes:!0})}catch{return null}const a=["gradle-8.9-bin","gradle-8.13-bin","gradle-8.14.3-bin"],s=i.filter(r=>r.isDirectory()&&/^gradle-8\./.test(r.name)).map(r=>r.name).sort((r,l)=>{const o=a.indexOf(r),d=a.indexOf(l);return o!==-1&&d!==-1?o-d:o!==-1?-1:d!==-1?1:l.localeCompare(r)}),c=process.platform==="win32"?"gradle.bat":"gradle";for(const r of s){const l=h.join(n,r);let o=[];try{o=await b.readdir(l,{withFileTypes:!0})}catch{continue}for(const d of o){if(!d.isDirectory())continue;const u=h.join(l,d.name);let m=[];try{m=await b.readdir(u,{withFileTypes:!0})}catch{continue}for(const g of m){if(!g.isDirectory())continue;const p=h.join(u,g.name,"bin",c);if(await T(p))return p}}}return null}function Ee(t){return String(t||"").replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\r?\n/g," ")}async function Et(){const t=J.LOCALAPPDATA||"",e=[t?h.join(t,"Programs","Antigravity IDE","bin","antigravity-ide.cmd"):"",t?h.join(t,"Programs","Antigravity IDE","Antigravity IDE.exe"):"",t?h.join(t,"Programs","antigravity","Antigravity.exe"):""].filter(Boolean);for(const n of e)if(await T(n))return n;for(const n of["antigravity-ide","antigravity","agy","code"]){const i=await L(process.platform==="win32"?"where":"which",[n],process.cwd(),5e3);if(i.ok&&i.stdout)return i.stdout.split(/\r?\n/)[0].trim()}return""}async function Dt(t=F){const[e,n,i,a,s,c]=await Promise.all([L("git",["--version"]),lt?Promise.resolve({ok:!1,stdout:"",stderr:""}):L("gh",["auth","status"]),L("dotnet",["--version"]),L("node",["-v"]),Pt(),Et()]),r=J.LOCALAPPDATA||"",l=[J.ANDROID_HOME,J.ANDROID_SDK_ROOT,r?h.join(r,"Android","Sdk"):""].filter(Boolean);let o="";for(const g of l)if(await T(g)){o=g;break}let d=null;const m=`${n.stdout}
${n.stderr}`.match(/Logged in to github\.com account\s+([^\s(]+)/i);return m&&(d=m[1]),{projectsDir:h.resolve(t),git:{ok:e.ok,version:e.stdout},localOnly:lt,github:{ok:n.ok&&!!d,user:d,disabled:lt},dotnet:{ok:i.ok,version:i.stdout},node:{ok:a.ok,version:a.stdout},androidSdk:{ok:!!o,path:o},gradle:{ok:!!s,path:s||""},antigravity:{ok:!!c,path:c||""}}}async function Ve({name:t,description:e="",platforms:n=["windows","android"],warrantyMonths:i=24,revisionNote:a="",previousBlueprint:s=null,geminiApiKey:c="",providerConfig:r=null}={}){const l=(t||"MRT Smart App").trim(),o=pt(l),d=await at({name:l,description:e,platforms:n,warrantyMonths:i,revisionNote:a,previousBlueprint:s,geminiApiKey:c,providerConfig:r});return{ok:!0,slug:o,blueprint:d,analyzedAt:d.analyzedAt,logs:[`[AI-ANALYST] ${d.analystAgent.name} (${d.analystAgent.code}) đã phân loại domain: ${d.domainLabel}`,`[AI-PLAN] Đề xuất ${d.programmingDirection.length} hướng lập trình & ${d.uiSpec.screens.length} màn hình UI (v${d.revisionNumber}).`]}}function Bt(t,e,n){const i=(e?.programmingDirection||[]).map((r,l)=>`${l+1}. ${r}`).join(`
`),a=(e?.modules||[]).map(r=>`- **${r.name}** (${r.owner}): ${r.detail}`).join(`
`),s=(e?.uiSpec?.screens||[]).map((r,l)=>`${l+1}. ${r}`).join(`
`),c=(e?.revisionHistory||[]).map(r=>`- **v${r.revision}** (${r.at}): ${r.note} — _${r.summary}_`).join(`
`);return`# Kế hoạch & Hướng Lập Trình — ${t}

- **AI Phân tích**: ${e?.analystAgent?.name||"Minh Thư"} (${e?.analystAgent?.code||"AGENT-BA-02"})
- **Kiến trúc sư**: ${e?.architectAgent?.name||"Huy Hoàng"} (${e?.architectAgent?.code||"AGENT-ARC-04"})
- **UX/UI**: ${e?.uxAgent?.name||"Quốc Anh"} (${e?.uxAgent?.code||"AGENT-UX-03"})
- **Domain**: ${e?.domainLabel||"General"} (\`${e?.domain||""}\`)
- **Nền tảng**: ${n.join(", ")}
- **Phiên bản thiết kế**: v${e?.revisionNumber||1} (Theme: ${e?.uiSpec?.theme||"dark"})

## Tóm tắt bài toán
${e?.problemSummary||t}

## Hướng lập trình cụ thể
${i}

## Module & Phân công AI Agent
${a}

## Màn hình giao diện
${s}

## Lịch sử chỉnh sửa
${c||"- Khởi tạo v1"}
`}function Nt(t,e=[]){const n=Array.isArray(e)&&e.length>0?e.map((i,a)=>`| ${a+1} | ${i.timeStr||i.at||"-"} | ${i.from||"-"} → ${i.to||"-"} | ${i.stage||i.action||"-"} | ${i.durationLabel||"-"} | ${i.status||"DONE"} |`).join(`
`):"| 1 | Khởi tạo | Leader MRT → AI Team | Khởi tạo & scaffold | - | DONE |";return`# Lịch sử Thời gian Bàn giao — ${t}

| # | Thời gian | Bàn giao | Nội dung | Thời lượng | Trạng thái |
|---|---|---|---|---|---|
`+n+`
`}async function ht({name:t,platforms:e=["windows","android"],description:n="",warrantyMonths:i=24,slugOverride:a=null,geminiApiKey:s="",blueprint:c=null,handoffs:r=[],baseDir:l=F}){const o=(t||"MRT Smart App").trim(),d=a?R(a,l).slug:pt(o),{target:u}=R(d,l),m=vt(d),g=d.replace(/[^a-z0-9]/g,"").slice(0,20)||"mrtapp",p=Array.isArray(e)&&e.length>0?e:["windows"],x=[],w=[];let v=null;const f=h.join(u,"project.meta.json");if(await T(f))try{v=JSON.parse(await b.readFile(f,"utf8"))}catch{v=null}const k=c||await at({name:o,description:n,platforms:p,warrantyMonths:i,previousBlueprint:null,geminiApiKey:s}),A=Number(k.revisionNumber)>1;v&&!A&&(await b.rm(h.join(u,"release"),{recursive:!0,force:!0}),await b.rm(h.join(u,"ui-preview"),{recursive:!0,force:!0}),v=null);const S=dt({name:o,slug:d,safeId:m,pkgSlug:g,description:n,platforms:p,warrantyMonths:i,blueprint:k}),P=await pe({name:o,description:n,domain:S.domain,geminiApiKey:s}),_=dt({name:o,slug:d,safeId:m,pkgSlug:g,description:n,platforms:p,warrantyMonths:i,aiSpec:P,blueprint:k}),$=_.bullets;w.push(`[SPEC] Phân loại ứng dụng: ${_.domainLabel} (${_.domain}) • v${k.revisionNumber||1}${P?" + AI Gemini Spec":""}`),await b.mkdir(u,{recursive:!0}),await b.mkdir(h.join(u,"docs"),{recursive:!0});const y=async(E,I)=>{const z=h.join(u,E);await b.mkdir(h.dirname(z),{recursive:!0}),await b.writeFile(z,I,"utf8"),x.push(E)};await y(".gitignore",`bin/
obj/
release/
node_modules/
.gradle/
build/
*.user
`),await y("README.md",`# ${o}

Khởi tạo tự động bởi **MRT SOFT HUB — Xưởng Phần Mềm 3D**.

- **Nền tảng**: ${p.join(", ")}
- **Bảo hành SLA**: ${i} tháng
- **Thư mục**: \`${u}\`

## Yêu cầu ban đầu
${n||o}
`),await y("docs/SRS.md",`# Đặc tả Yêu cầu Phần mềm (SRS) — ${o}

## 1. Mục tiêu
${n||o}

## 2. Nền tảng mục tiêu
${p.map(E=>`- ${E.toUpperCase()}`).join(`
`)}

## 3. Tính năng cốt lõi
${$.map((E,I)=>`${I+1}. ${E}`).join(`
`)}

## 4. Chính sách bảo hành
- Thời hạn: ${i} tháng (SLA 99.98%)
`),await y("docs/ARCHITECTURE.md",`# Kiến trúc Hệ thống — ${o}

- **Windows**: C# .NET 10 WinForms Desktop (\`windows/${m}.csproj\`)
- **Web**: HTML5 / CSS3 / ES Module (\`web/\`)
- **Android**: Kotlin (\`android/\`)
- **Live UI Preview**: \`ui-preview/index.html\`
- **Đóng gói phát hành**: \`release/\`
`),await y("docs/PROGRAMMING_PLAN.md",Bt(o,k,p)),await y("docs/HANDOFF_TIMELINE.md",Nt(o,r));const H=bt(_,k);await y("ui-preview/index.html",H),w.push(`[UI-PREVIEW] Đã dựng giao diện tương tác trực tiếp (v${k.revisionNumber||1}) tại ui-preview/index.html`);const j=(k.programmingDirection||[]).map((E,I)=>`${I+1}. ${E}`).join(`
`);if(await y("ANTIGRAVITY_BRIEF.md",`# Antigravity Development Brief — ${o}

Mở thư mục \`${u}\` trong **Antigravity IDE** và dùng prompt sau để tiếp tục code sâu hơn:

> Hãy đọc \`docs/PROGRAMMING_PLAN.md\`, \`docs/SRS.md\` và mã nguồn hiện có trong thư mục này (${p.join(", ")}). Giao diện đã được chốt ở phiên bản v${k.revisionNumber||1} (tham chiếu \`ui-preview/index.html\`). Hãy tiếp tục hoàn thiện nghiệp vụ, lưu trữ dữ liệu cục bộ và kiểm thử tự động.

## Hướng lập trình đã phân tích
${j}
`+Ft(k)),p.includes("windows")){const E=`<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>WinExe</OutputType>
    <TargetFramework>net10.0-windows</TargetFramework>
    <Nullable>enable</Nullable>
    <UseWindowsForms>true</UseWindowsForms>
    <ImplicitUsings>enable</ImplicitUsings>
    <EnableWindowsTargeting>true</EnableWindowsTargeting>
    <AssemblyName>${m}</AssemblyName>
    <PublishSingleFile>true</PublishSingleFile>
    <SelfContained>false</SelfContained>
    <IncludeNativeLibrariesForSelfExtract>true</IncludeNativeLibrariesForSelfExtract>
    <DebugType>none</DebugType>
    <DebugSymbols>false</DebugSymbols>
  </PropertyGroup>
</Project>
`,I=`namespace ${m};

internal static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new MainForm());
    }
}
`,z=Ce(_);await y(`windows/${m}.csproj`,E),await y("windows/Program.cs",I),await y("windows/MainForm.cs",z),w.push(`[WIN] Tạo ứng dụng C# .NET 10 WinForms đầy đủ nghiệp vụ (${_.domainLabel}) tại windows/${m}.csproj`)}if(p.includes("web")){const E=Ae(_);await y("web/package.json",JSON.stringify({name:`${d}-web`,version:"1.0.0",private:!0,type:"module"},null,2)),await y("web/index.html",E.indexHtml),await y("web/styles.css",E.stylesCss),await y("web/app.js",E.appJs),w.push(`[WEB] Tạo ứng dụng Web (${_.domainLabel}) tại web/index.html`)}if(p.includes("android")){const E=await Dt(l),I=Le(_);await y("android/settings.gradle.kts",`pluginManagement {
  repositories {
    google()
    mavenCentral()
    gradlePluginPortal()
  }
}
dependencyResolutionManagement {
  repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
  repositories {
    google()
    mavenCentral()
  }
}

rootProject.name = "${m}"
include(":app")
`),await y("android/gradle.properties",`org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
kotlin.code.style=official
`),await y("android/build.gradle.kts",`plugins {
  id("com.android.application") version "8.7.2" apply false
  id("org.jetbrains.kotlin.android") version "2.0.21" apply false
}
`),await y("android/app/build.gradle.kts",`plugins {
  id("com.android.application")
  id("org.jetbrains.kotlin.android")
}

android {
  namespace = "com.mrtsofthub.${g}"
  compileSdk = 35
  defaultConfig {
    applicationId = "com.mrtsofthub.${g}"
    minSdk = 26
    targetSdk = 35
    versionCode = 1
    versionName = "1.0.0"
  }
  compileOptions {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
  }
  kotlinOptions {
    jvmTarget = "17"
  }
}
`),await y("android/app/src/main/res/values/strings.xml",I.stringsXml);let z=I.manifestXml;const B=k.uiSpec?.appIcon;if(B&&/^assets\/icon-[a-z0-9]+\.(png|jpg|webp)$/.test(B)){const C=h.join(u,"ui-preview",B);if(await T(C)){const G=h.join(u,"android/app/src/main/res/drawable");await b.mkdir(G,{recursive:!0});for(const O of["png","jpg","webp"])await b.rm(h.join(G,`ic_launcher.${O}`),{force:!0});const U=B.split(".").pop();await b.copyFile(C,h.join(G,`ic_launcher.${U}`)),x.push(`android/app/src/main/res/drawable/ic_launcher.${U}`),z=z.replace("<application ",'<application android:icon="@drawable/ic_launcher" '),w.push("[ANDROID] Đã đóng gói icon ứng dụng từ ảnh Gemini.")}}if(await y("android/app/src/main/AndroidManifest.xml",z),await y(`android/app/src/main/java/com/mrtsofthub/${g}/MainActivity.kt`,I.mainActivityKt),E.androidSdk.ok){const C=E.androidSdk.path.replace(/\\/g,"\\\\");await y("android/local.properties",`sdk.dir=${C}
`)}w.push(`[ANDROID] Tạo ứng dụng Kotlin Android đầy đủ (${_.domainLabel}) tại android/app/src/main/java/com/mrtsofthub/${g}/MainActivity.kt`)}p.includes("ios")&&(await y("ios/App.swift",`import SwiftUI

@main
struct ${m}App: App {
  var body: some Scene {
    WindowGroup {
      Text("${Ee(o)} — MRT SOFT HUB")
    }
  }
}
`),w.push("[IOS] Tạo mã nguồn SwiftUI tại ios/App.swift"));const W={name:o,slug:d,safeId:m,domain:_.domain,domainLabel:_.domainLabel,platforms:p,description:n||o,warrantyMonths:Number(i)||24,createdAt:v?.createdAt||new Date().toISOString(),lastBuildAt:v?.lastBuildAt||null,outputs:v?.outputs||[],githubUrl:v?.githubUrl||null,previewUrl:`/preview/${d}/`,blueprint:k,workflow:{status:"scaffolded",revision:k.revisionNumber||1,handoffs:Array.isArray(r)&&r.length>0?r:v?.workflow?.handoffs||[],approvedAt:v?.workflow?.approvedAt||null,codeRoomDeliveredAt:v?.workflow?.codeRoomDeliveredAt||null}};return await y("project.meta.json",JSON.stringify(W,null,2)),await T(h.join(u,".git"))||(await L("git",["init","-b","main"],u)).ok&&(await L("git",["add","-A"],u),await L("git",["commit","-m",`feat: khởi tạo ${o} từ MRT SOFT HUB`],u),w.push("[GIT] Đã khởi tạo Git repo & tạo commit đầu tiên")),{ok:!0,slug:d,projectDir:u,filesCreated:x,previewUrl:`/preview/${d}/`,blueprint:k,meta:W,logs:w}}async function De({slug:t,baseDir:e=F}){const{target:n,slug:i}=R(t,e),a=h.join(n,"project.meta.json");if(!await T(a))throw new Error(`Không tìm thấy dự án "${i}" trong ${n}`);const s=JSON.parse(await b.readFile(a,"utf8")),c=h.join(n,"release");await b.mkdir(c,{recursive:!0});const r=[],l=[];let o=!0;if(s.platforms.includes("windows")){const u=h.join(n,"windows"),m=`${s.safeId}.csproj`,g=h.join(c,"windows");await b.rm(g,{recursive:!0,force:!0}),await b.mkdir(g,{recursive:!0}),l.push(`[WIN] Đang biên dịch Single-File dotnet publish ${m} -c Release -r win-x64 ...`);const p=await L("dotnet",["publish",m,"-c","Release","-r","win-x64","--self-contained","false","-p:PublishSingleFile=true","-p:IncludeNativeLibrariesForSelfExtract=true","-p:DebugType=none","-p:DebugSymbols=false","-o",g,"--nologo"],u,18e4);if(p.ok){const x=h.join(g,`${s.safeId}.exe`);if(await T(x)){const w=await b.stat(x);r.push({platform:"windows",file:`release/windows/${s.safeId}.exe`,fullPath:x,sizeBytes:w.size,status:"BUILT"}),l.push(`[WIN] THÀNH CÔNG: ${x} (${Math.round(w.size/1024)} KB)`)}else o=!1,l.push("[WIN] Lỗi: Không thấy file .exe đầu ra sau khi publish.")}else o=!1,l.push(`[WIN] Lỗi biên dịch: ${p.stderr||p.stdout}`)}if(s.platforms.includes("web")){const u=h.join(n,"web"),m=h.join(c,"web"),g=await L("node",["--check","app.js"],u);g.ok?(await b.cp(u,m,{recursive:!0}),r.push({platform:"web",file:"release/web/index.html",fullPath:h.join(m,"index.html"),sizeBytes:0,status:"BUILT"}),l.push(`[WEB] THÀNH CÔNG: Đã kiểm tra & đóng gói web tại ${m}`)):(o=!1,l.push(`[WEB] Lỗi cú pháp JS: ${g.stderr}`))}if(s.platforms.includes("android")){const u=h.join(n,"android"),m=h.join(u,"app","src","main","AndroidManifest.xml");if(await T(m)){const g=process.platform==="win32"?"gradlew.bat":"gradlew",p=h.join(u,g),w=await T(p)?p:await Pt(),v=await Dt(e);if(w&&v.androidSdk.ok){const f=v.androidSdk.path.replace(/\\/g,"\\\\"),k=h.join(u,"local.properties");await T(k)||await b.writeFile(k,`sdk.dir=${f}
`,"utf8"),l.push(`[ANDROID] Đang biên dịch APK bằng Gradle (${h.basename(w)})...`);const A=await L(w,["assembleDebug","--no-daemon"],u,24e4),S=h.join(u,"app","build","outputs","apk","debug","app-debug.apk");if(A.ok&&await T(S)){const P=h.join(c,"android");await b.mkdir(P,{recursive:!0});const _=`${s.safeId}-debug.apk`,$=h.join(P,_);await b.copyFile(S,$);const y=await b.stat($);r.push({platform:"android",file:`release/android/${_}`,fullPath:$,sizeBytes:y.size,status:"BUILT"}),l.push(`[ANDROID] THÀNH CÔNG: ${$} (${Math.round(y.size/1024)} KB)`)}else o=!1,l.push(`[ANDROID] Lỗi biên dịch Gradle: ${A.stderr||A.stdout}`)}else r.push({platform:"android",file:"android/app/src/main/AndroidManifest.xml",fullPath:u,sizeBytes:0,status:"SOURCE_READY"}),l.push(`[ANDROID] Chưa tìm thấy Gradle/SDK hoàn chỉnh; mã nguồn Kotlin sẵn sàng mở bằng Android Studio tại ${u}`)}}const d=r.map(u=>u.platform==="web"&&u.status==="BUILT"?{...u,testUrl:`/preview/${i}/`}:u.status==="BUILT"?{...u,testUrl:`/api/factory/download?slug=${encodeURIComponent(i)}&file=${encodeURIComponent(u.file)}`}:u);return s.lastBuildAt=new Date().toISOString(),s.outputs=d,s.previewUrl=`/preview/${i}/`,s.workflow={...s.workflow||{},status:o?"awaiting_review":"build_error",lastBuildAt:s.lastBuildAt},await b.writeFile(a,JSON.stringify(s,null,2),"utf8"),await b.writeFile(h.join(n,"docs","BUILD_REPORT.md"),`# Báo cáo Build — ${s.name}

- **Thời gian**: ${s.lastBuildAt}
- **Kết quả**: ${o?"THÀNH CÔNG":"CÓ LỖI"}

## Sản phẩm đầu ra
`+d.map(u=>`- **${u.platform.toUpperCase()}**: \`${u.file}\` (${u.status})${u.testUrl?` — Test: \`${u.testUrl}\``:""}`).join(`
`)+`

## Logs
\`\`\`
${l.join(`
`)}
\`\`\`
`,"utf8"),{ok:o,slug:i,projectDir:n,releaseDir:c,previewUrl:`/preview/${i}/`,blueprint:s.blueprint||null,outputs:d,logs:l,meta:s}}async function ze({slug:t,baseDir:e=F,visibility:n="private",repoName:i=null}){_t();const{target:a,slug:s}=R(t,e),c=h.join(a,"project.meta.json");if(!await T(c))throw new Error(`Không tìm thấy dự án "${s}"`);const r=JSON.parse(await b.readFile(c,"utf8")),l=[],o=pt(i||s),d=n==="public"?"--public":"--private";await T(h.join(a,".git"))||await L("git",["init","-b","main"],a),await L("git",["add","-A"],a),(await L("git",["status","--porcelain"],a)).stdout&&await L("git",["commit","-m",`chore: cập nhật build ${r.name}`],a);const m=await L("git",["remote","get-url","origin"],a);let g=r.githubUrl;if(m.ok){l.push("[GITHUB] Đang push lên origin main...");const x=await L("git",["push","-u","origin","main"],a,12e4);if(!x.ok)throw new Error(`Git push lỗi: ${x.stderr||x.stdout}`);l.push("[GITHUB] Push cập nhật thành công!")}else{l.push(`[GITHUB] Đang tạo repo "${o}" (${n}) và đẩy code...`);const x=await L("gh",["repo","create",o,d,"--source=.","--remote=origin","--push"],a,12e4);if(!x.ok)throw new Error(`Không thể đẩy lên GitHub: ${x.stderr||x.stdout}`);l.push(x.stdout||"[GITHUB] Đã tạo repo và push thành công!")}const p=await L("gh",["repo","view","--json","url","-q",".url"],a);return p.ok&&p.stdout&&(g=p.stdout.trim()),r.githubUrl=g,await b.writeFile(c,JSON.stringify(r,null,2),"utf8"),{ok:!0,slug:s,githubUrl:g,logs:l,meta:r}}async function Ue({slug:t,baseDir:e=F}){const{target:n}=R(t,e);if(!await T(n))throw new Error("Thư mục dự án chưa tồn tại.");return process.platform==="win32"&&tt("explorer.exe"),{ok:!0,projectDir:n}}async function We({slug:t,relFile:e,baseDir:n=F}){const{target:i}=R(t,n),a=h.resolve(i,"release"),s=String(e||"").replace(/\\/g,"/").replace(/^\/+/,""),c=h.resolve(i,s);if(!c.startsWith(a+h.sep)&&c!==a)throw new Error("Đường dẫn file phát hành không hợp lệ.");if(!await T(c))throw new Error(`Không tìm thấy file phát hành: ${s}`);const r=await b.stat(c);if(!r.isFile())throw new Error("Mục được chọn không phải là tệp tin.");return{fullPath:c,fileName:h.basename(c),sizeBytes:r.size}}const Be=[J.MRT_MUMU_MANAGER||"","C:\\Program Files\\Netease\\MuMuPlayer\\nx_main\\MuMuManager.exe","C:\\Program Files\\Netease\\MuMuPlayerGlobal-12.0\\shell\\MuMuManager.exe","C:\\Program Files\\Netease\\MuMuPlayer-12.0\\shell\\MuMuManager.exe","D:\\Program Files\\Netease\\MuMuPlayer\\nx_main\\MuMuManager.exe","E:\\Program Files\\Netease\\MuMuPlayer\\nx_main\\MuMuManager.exe"].filter(Boolean);async function It(){for(const t of Be)if(await T(t))return t;return null}async function gt(t,e){const n=await L(t,["info","-v","all"],e,1e4);if(!n.ok||!n.stdout)return[];try{const i=JSON.parse(n.stdout.trim());return(i&&typeof i=="object"?i.index!==void 0?[i]:Object.values(i):[]).filter(s=>s&&s.index!==void 0)}catch{return[]}}async function Ne(t){const e=[h.join(t,"android","app","build.gradle.kts"),h.join(t,"android","app","build.gradle"),h.join(t,"android","app","src","main","AndroidManifest.xml")];for(const n of e)if(await T(n))try{const i=await b.readFile(n,"utf8"),a=i.match(/applicationId\s*=?\s*["']([^"']+)["']/)||i.match(/namespace\s*=?\s*["']([^"']+)["']/)||i.match(/package\s*=\s*["']([^"']+)["']/);if(a&&a[1])return a[1].trim()}catch{}return""}async function Ie(t,e){const n=await It();if(!n)return null;const i=await gt(n,e);if(!i.length)return null;let a=i.find(o=>o.is_android_started)||i.find(o=>o.is_process_started)||i[0];const s=String(a.index),c=a.name||`MuMu #${s}`;if(!a.is_android_started){await L(n,["control","-v",s,"launch"],e,15e3);for(let o=0;o<25;o++){await new Promise(m=>setTimeout(m,2e3));const u=(await gt(n,e)).find(m=>String(m.index)===s);if(u&&(a=u,u.is_android_started))break}}if(await L(n,["control","-v",s,"show_window"],e,8e3),!a.is_android_started)return{ok:!0,action:"mumu_booting",platform:"android",fullPath:t,launcher:n,vmIndex:s,message:`Đang khởi động MuMu Player (${c}) — hãy đợi vài giây cho Android vào màn hình chính rồi bấm Chạy thử APK lại để cài ${h.basename(t)}!`};let r=await L(n,["control","-v",s,"app","install","-apk",t],e,6e4);if(!r.ok){const o=h.join(h.dirname(n),"adb.exe"),d=a.adb_port||16384,u=a.adb_host_ip||"127.0.0.1";await T(o)&&(await L(o,["connect",`${u}:${d}`],e,1e4),r=await L(o,["-s",`${u}:${d}`,"install","-r",t],e,6e4))}if(!r.ok)return null;const l=await Ne(e);return l&&await L(n,["control","-v",s,"app","launch","-pkg",l],e,15e3),{ok:!0,action:"launched_mumu",platform:"android",fullPath:t,launcher:n,vmIndex:s,packageName:l||void 0,message:l?`Đã cài và mở ${h.basename(t)} (${l}) trực tiếp trên MuMu Player (${c})!`:`Đã cài trực tiếp ${h.basename(t)} lên MuMu Player (${c})!`}}async function qe(){const t=await It();if(!t)return{ok:!1,reason:"Chưa tìm thấy MuMu Player trên máy."};const n=(await gt(t,process.cwd())).find(c=>c.is_android_started);if(!n)return{ok:!1,reason:'MuMu Player chưa chạy. Bấm "Chạy APK trên MuMu" để khởi động.'};const i=h.join(h.dirname(t),"adb.exe"),a=await T(i)?i:"adb",s=`${n.adb_host_ip||"127.0.0.1"}:${n.adb_port||16384}`;return await L(a,["connect",s],process.cwd(),5e3),new Promise(c=>{const r=[],l=tt(a),o=setTimeout(()=>{try{l.kill()}catch{}c({ok:!1,reason:"Hết thời gian chụp màn hình MuMu."})},6e3);l.stdout.on("data",d=>r.push(d)),l.on("error",()=>{clearTimeout(o),c({ok:!1,reason:"Không chạy được ADB của MuMu."})}),l.on("close",d=>{clearTimeout(o);const u=Buffer.concat(r);d===0&&u.length>100&&u[0]===137&&u[1]===80?c({ok:!0,pngBuffer:u,vmName:n.name||"MuMu Player"}):c({ok:!1,reason:"Chưa lấy được khung hình từ MuMu."})})})}async function Ke({slug:t,platform:e,baseDir:n=F}){const{target:i,slug:a}=R(t,n),s=h.join(i,"project.meta.json");if(!await T(s))throw new Error(`Không tìm thấy dự án "${a}".`);const r=JSON.parse(await b.readFile(s,"utf8")).outputs||[],l=(e?r.find(d=>d.platform===e):null)||r.find(d=>d.status==="BUILT")||r[0];if(!l)throw new Error("Dự án chưa có sản phẩm build để chạy thử. Hãy bấm Build Thật trước.");const o=h.resolve(i,l.file);if(!o.startsWith(i+h.sep))throw new Error("Đường dẫn file test không hợp lệ.");if(l.platform==="web"){if(!await T(o))throw new Error("Chưa thấy bản build Web tại release/web/index.html.");return{ok:!0,action:"open_url",platform:"web",testUrl:`/preview/${a}/`,fullPath:o,message:`Mở đường dẫn Web preview: /preview/${a}/`}}if(l.platform==="windows"){if(!await T(o))throw new Error(`Không tìm thấy file .exe tại ${o}`);return tt(o,[],{cwd:h.dirname(o)}),{ok:!0,action:"launched_exe",platform:"windows",fullPath:o,message:`Đã khởi chạy trực tiếp ${h.basename(o)} để test.`}}if(l.platform==="android"&&l.status==="BUILT"&&await T(o)){const d=await Ie(o,i);if(d)return d;if(await T(st))return tt(st,[o],{cwd:h.dirname(st)}),{ok:!0,action:"launched_apkstart",platform:"android",fullPath:o,launcher:st,message:`Đã mở ApkStart để chạy test ${h.basename(o)}!`};const u=await L("adb",["devices"],i,8e3);return u.ok&&u.stdout.split(/\r?\n/).some(g=>/\tdevice$/i.test(g.trim()))&&(await L("adb",["install","-r",o],i,45e3)).ok?{ok:!0,action:"installed_adb",platform:"android",fullPath:o,message:`Đã cài trực tiếp ${h.basename(o)} lên thiết bị Android qua ADB!`}:(process.platform==="win32"&&tt("explorer.exe"),{ok:!0,action:"revealed_apk",platform:"android",fullPath:o,message:`Chưa thấy thiết bị ADB kết nối — đã mở Explorer chọn sẵn file ${h.basename(o)} để cài/test.`})}return process.platform==="win32"&&tt("explorer.exe"),{ok:!0,action:"opened_folder",platform:l.platform,fullPath:i,message:`Đã mở thư mục dự án tại ${i}`}}async function Je(t=F){const e=h.resolve(t);if(!await T(e))return[];const n=await b.readdir(e,{withFileTypes:!0}),i=[];for(const a of n){if(!a.isDirectory())continue;const s=h.join(e,a.name,"project.meta.json");if(await T(s))try{const c=JSON.parse(await b.readFile(s,"utf8")),r=(c.outputs||[]).map(l=>l.status==="BUILT"&&!l.testUrl?l.platform==="web"?{...l,testUrl:`/preview/${c.slug||a.name}/`}:{...l,testUrl:`/api/factory/download?slug=${encodeURIComponent(c.slug||a.name)}&file=${encodeURIComponent(l.file)}`}:l);i.push({...c,outputs:r,projectDir:h.join(e,a.name)})}catch{}}return i.sort((a,s)=>String(s.createdAt).localeCompare(String(a.createdAt)))}async function Xe({repo:t="nguyenthanhmrt/mrt-soft-hub",branch:e="main",appName:n="MRT Cloud App",slug:i="",platforms:a="android,windows,web",description:s="",warrantyMonths:c=24,buildId:r=""}={}){_t();const l=String(t||"").trim().replace(/^https?:\/\/github\.com\//i,"").replace(/\.git$/i,"").replace(/^\/+|\/+$/g,""),o=String(e||"main").trim()||"main",d=String(n||"MRT Cloud App").trim().slice(0,80)||"MRT Cloud App",u=(String(i||"").trim().toLowerCase()||pt(d)).slice(0,36),m=String(r||Date.now().toString(36)).trim().toLowerCase(),g=k=>{const A=new Error(k);return A.statusCode=400,A};if(!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(l))throw g(`Repo GitHub không hợp lệ: "${t}" (dạng chuẩn: owner/repo).`);if(!/^[A-Za-z0-9._/-]+$/.test(o))throw g(`Nhánh Git không hợp lệ: "${e}".`);if(!/^[a-z0-9-]+$/.test(u))throw g(`Slug dự án không hợp lệ: "${u}".`);if(!/^[a-z0-9_-]+$/.test(m))throw g(`Mã build_id không hợp lệ: "${r}".`);const x=(Array.isArray(a)?a:String(a||"android,windows,web").split(",")).map(k=>String(k).trim().toLowerCase()).filter(k=>["android","windows","web"].includes(k)).join(",")||"android,windows,web",w=String(s||d).slice(0,500),v=String(Number(c)||24),f=await L("gh",["workflow","run","cloud-build.yml","-R",l,"--ref",o,"-f",`app_name=${d}`,"-f",`slug=${u}`,"-f",`platforms=${x}`,"-f",`description=${w}`,"-f",`warranty_months=${v}`,"-f",`build_id=${m}`],process.cwd(),3e4);if(!f.ok)throw new Error(f.stderr||f.stdout||"Không thể chạy gh workflow run trên PC Local.");return{ok:!0,via:"local-gh",repo:l,branch:o,slug:u,buildId:m}}async function ft(t,e={}){const n=String(e.slug||h.basename(t)).replace(/[^a-z0-9]/g,"").slice(0,20)||"mrtapp",i=[{rel:"ui-preview/index.html",platform:"ui",language:"html"},{rel:`android/app/src/main/java/com/mrtsofthub/${n}/MainActivity.kt`,platform:"android",language:"kotlin"},{rel:"windows/MainForm.cs",platform:"windows",language:"csharp"},{rel:"windows/Program.cs",platform:"windows",language:"csharp"},{rel:"web/index.html",platform:"web",language:"html"},{rel:"web/app.js",platform:"web",language:"javascript"},{rel:"docs/PROGRAMMING_PLAN.md",platform:"docs",language:"markdown"},{rel:"docs/LEADER_HANDOFF.md",platform:"docs",language:"markdown"},{rel:"ANTIGRAVITY_BRIEF.md",platform:"docs",language:"markdown"}],a=[];for(const s of i){const c=h.join(t,s.rel);if(await T(c))try{const r=await b.readFile(c,"utf8"),l=r.length>16e3?r.slice(0,16e3)+`
// ... (truncated for preview)`:r,o=r.split(/\r?\n/),d=o.slice(0,24).join(`
`);a.push({path:s.rel,platform:s.platform,language:s.language,lineCount:o.length,excerpt:d,content:l})}catch{}}return a}async function Qe({slug:t,baseDir:e=F}){const{target:n,slug:i}=R(t,e),a=h.join(n,"project.meta.json");if(!await T(a))throw new Error(`Không tìm thấy dự án "${i}" trong ${n}`);const s=JSON.parse(await b.readFile(a,"utf8")),c=h.join(n,"ui-preview","index.html");if(!await T(c)){const l=s.blueprint||await at({name:s.name,description:s.description||s.name,platforms:s.platforms||["android","windows"],warrantyMonths:s.warrantyMonths||24}),o=dt({name:s.name,slug:i,safeId:s.safeId||vt(i),pkgSlug:i.replace(/[^a-z0-9]/g,"").slice(0,20)||"mrtapp",description:s.description||s.name,platforms:s.platforms||["android","windows"],warrantyMonths:s.warrantyMonths||24,blueprint:l});await b.mkdir(h.join(n,"ui-preview"),{recursive:!0}),await b.writeFile(c,bt(o,l),"utf8"),s.blueprint=l,s.previewUrl=`/preview/${i}/`,await b.writeFile(a,JSON.stringify(s,null,2),"utf8")}const r=await ft(n,s);return{ok:!0,slug:i,projectDir:n,previewUrl:`/preview/${i}/`,blueprint:s.blueprint||null,meta:s,files:r}}async function Ye({slug:t,feedback:e="",geminiApiKey:n="",handoffs:i=[],baseDir:a=F}){const s=String(e||"").trim();if(!s)throw new Error("Vui lòng nhập nội dung góp ý để AI Agent chỉnh sửa.");const{target:c,slug:r}=R(t,a),l=h.join(c,"project.meta.json");if(!await T(l))throw new Error(`Không tìm thấy dự án "${r}" trong ${c}`);const o=JSON.parse(await b.readFile(l,"utf8")),d=o.blueprint||null;let u;if(s===Fe&&d){const v=(Number(d.revisionNumber)||1)+1,f="Đồng bộ thiết kế mới nhất & chỉ thị của các AI Agent vào mã nguồn";u={...d,revisionNumber:v,revision:v,revisionSummary:f,revisedByAgents:["AGENT-UX-03 Quốc Anh (UX/UI)","AGENT-AND-10 Phúc Thịnh (Android)","AGENT-WIN-11 Bảo Long (Windows)"],revisionHistory:[...d.revisionHistory||[],{revision:v,at:new Date().toISOString(),note:f,summary:f,agents:["Quốc Anh","Phúc Thịnh","Bảo Long"]}]}}else{u=await at({name:o.name,description:o.description||o.name,platforms:o.platforms||["android","windows"],warrantyMonths:o.warrantyMonths||24,revisionNote:s,previousBlueprint:d,geminiApiKey:n}),u.agentDirectives=d?.agentDirectives||[];const v=(d?.agentDirectives||[]).map(f=>`[Chỉ thị ${f.agent} • ${f.role}] ${f.prompt}`);u.programmingDirection=[...u.programmingDirection||[],...v].slice(-20),u.requirementTrace=[...u.requirementTrace||[],...(d?.requirementTrace||[]).filter(f=>String(f.id).startsWith("ba-"))]}const m=`
## Phiên bản v${u.revisionNumber} — ${new Date().toISOString()}
- **Yêu cầu chỉnh sửa**: ${s}
- **AI Agent thực hiện**: ${(u.revisedByAgents||[]).join(", ")}
- **Thay đổi áp dụng**: ${u.revisionSummary}
`;await b.mkdir(h.join(c,"docs"),{recursive:!0}),await b.appendFile(h.join(c,"docs","REVISION_LOG.md"),m,"utf8");const g=Array.isArray(i)&&i.length>0?i:o.workflow?.handoffs||[],p=await ht({name:o.name,platforms:o.platforms||["android","windows"],description:o.description||o.name,warrantyMonths:o.warrantyMonths||24,slugOverride:r,geminiApiKey:n,blueprint:u,handoffs:g,baseDir:a}),x=await De({slug:r,baseDir:a}),w=await ft(c,x.meta);return{ok:x.ok,slug:r,projectDir:c,blueprint:u,buildResult:x,previewUrl:`/preview/${r}/?rev=${u.revisionNumber}&t=${Date.now()}`,files:w,logs:[`[AI-REVISE] Đã áp dụng chỉnh sửa v${u.revisionNumber}: ${u.revisionSummary}`,...p.logs||[],...x.logs||[]],meta:x.meta}}async function Ze({slug:t,handoffs:e=[],baseDir:n=F}){const{target:i,slug:a}=R(t,n),s=h.join(i,"project.meta.json");if(!await T(s))throw new Error(`Không tìm thấy dự án "${a}" trong ${i}`);const c=JSON.parse(await b.readFile(s,"utf8")),r=c.blueprint||{},l=await ft(i,c),o=new Date().toISOString(),d=Number(r.revisionNumber||c.workflow?.revision||1),u=`Hãy đọc docs/LEADER_HANDOFF.md, docs/PROGRAMMING_PLAN.md và mã nguồn trong "${i}". Dự án "${c.name}" (v${d}) đã được nghiệm thu giao diện & đóng gói cho ${(c.platforms||[]).join(", ")}. Tiếp tục phát triển chi tiết nghiệp vụ, kết nối dữ liệu và hoàn thiện test tự động trong Phòng Code.`,m={projectName:c.name,slug:a,domain:c.domain,domainLabel:c.domainLabel,revision:d,approvedAt:o,previewUrl:`/preview/${a}/`,theme:r.uiSpec?.theme||"dark",accentColor:r.uiSpec?.accentColor||"#38bdf8",programmingDirection:r.programmingDirection||[],uiScreens:r.uiSpec?.screens||[],outputs:c.outputs||[],files:l.map(p=>({path:p.path,platform:p.platform,language:p.language,lineCount:p.lineCount,excerpt:p.excerpt})),antigravityPrompt:u};await b.mkdir(h.join(i,"docs"),{recursive:!0}),await b.writeFile(h.join(i,"docs","CODE_ROOM_BUNDLE.json"),JSON.stringify(m,null,2),"utf8");const g=`# Hồ Sơ Tổng Hợp Leader MRT → Phòng Code

- **Dự án**: ${c.name} (\`${a}\`)
- **Phiên bản nghiệm thu**: v${d}
- **Thời gian bàn giao vào Phòng Code**: ${o}
- **Giao diện đã duyệt**: \`ui-preview/index.html\` (${m.theme}, accent ${m.accentColor})

## Hướng lập trình đã chốt
${(m.programmingDirection||[]).map((p,x)=>`${x+1}. ${p}`).join(`
`)}

## Tệp mã nguồn bàn giao cho Phòng Code
${l.map(p=>`- \`${p.path}\` (${p.platform.toUpperCase()}, ${p.lineCount} dòng)`).join(`
`)}

## Prompt tiếp tục code trên Antigravity
> ${u}
`;return await b.writeFile(h.join(i,"docs","LEADER_HANDOFF.md"),g,"utf8"),Array.isArray(e)&&e.length>0&&await b.writeFile(h.join(i,"docs","HANDOFF_TIMELINE.md"),Nt(c.name,e),"utf8"),await b.writeFile(h.join(i,"ANTIGRAVITY_BRIEF.md"),`# Antigravity Development Brief — ${c.name} (Đã nghiệm thu v${d})

Leader MRT đã tổng hợp giao diện & mã nguồn vào **Phòng Code** lúc ${o}.

## Prompt tiếp tục code trên Antigravity

> ${u}
`,"utf8"),c.workflow={...c.workflow||{},status:"code_room_ready",revision:d,approvedAt:o,codeRoomDeliveredAt:o,handoffs:Array.isArray(e)&&e.length>0?e:c.workflow?.handoffs||[]},await b.writeFile(s,JSON.stringify(c,null,2),"utf8"),await T(h.join(i,".git"))&&(await L("git",["add","-A"],i),(await L("git",["status","--porcelain"],i)).stdout&&await L("git",["commit","-m",`chore: Leader MRT tổng hợp v${d} vào Phòng Code`],i)),{ok:!0,slug:a,projectDir:i,bundle:m,antigravityPrompt:u,files:l,meta:c,logs:[`[LEADER-MRT] Đã tổng hợp giao diện v${d} + ${l.length} tệp mã nguồn vào Phòng Code.`,"[CODE-ROOM] Đã lưu docs/LEADER_HANDOFF.md & docs/CODE_ROOM_BUNDLE.json."]}}async function tn({slug:t,baseDir:e=F}){const{target:n,slug:i}=R(t,e);if(!await T(n))throw new Error(`Thư mục dự án "${i}" chưa tồn tại.`);let a={};const s=h.join(n,"project.meta.json");if(await T(s))try{a=JSON.parse(await b.readFile(s,"utf8"))}catch{a={}}const c=`Hãy mở thư mục "${n}", đọc docs/LEADER_HANDOFF.md và docs/PROGRAMMING_PLAN.md, sau đó tiếp tục phát triển mã nguồn cho "${a.name||i}" trên các nền tảng ${(a.platforms||["android","windows"]).join(", ")}.`,r=await Et();if(!r)return{ok:!0,launched:!1,executable:"",projectDir:n,antigravityPrompt:c,message:"Không tìm thấy CLI/App Antigravity IDE trên máy — hãy mở thư mục dự án thủ công và dán prompt."};try{const l=process.platform==="win32"&&/\.(bat|cmd)$/i.test(r);return tt(l?"cmd.exe":r,l?["/c",r,n]:[n],{cwd:n,detached:!0,stdio:"ignore",windowsHide:!1}).unref(),{ok:!0,launched:!0,executable:r,projectDir:n,antigravityPrompt:c,message:`Đã mở dự án "${a.name||i}" trong Antigravity IDE (${h.basename(r)})!`}}catch(l){return{ok:!0,launched:!1,executable:r,projectDir:n,antigravityPrompt:c,message:`Không thể khởi chạy tự động Antigravity (${l.message}) — đã chuẩn bị sẵn prompt để copy.`}}}const Me={"AGENT-BA-02":{name:"Minh Thư",role:"Business Analyst",station:1},"AGENT-ARC-04":{name:"Huy Hoàng",role:"Solution Architect",station:3},"AGENT-UX-03":{name:"Quốc Anh",role:"UX/UI Designer",station:2},"AGENT-TL-05":{name:"Tuấn Kiệt",role:"Tech Lead",station:4},"AGENT-AND-10":{name:"Phúc Thịnh",role:"Android Lead",station:9},"AGENT-WIN-11":{name:"Bảo Long",role:"Windows Lead",station:10},"AGENT-BE-12":{name:"Linh Trần",role:"Backend / Core",station:11},"AGENT-QA-13":{name:"Khang Đỗ",role:"QA Lead",station:12}},Mt=`
## Chỉ thị bổ sung từ AI Agent`,Fe="__SYNC_DESIGN__";function Ft(t){const e=t?.agentDirectives||[];if(!e.length)return"";const n=e.map((i,a)=>`${a+1}. **${i.agent}** (${i.role}) — ${i.prompt}${i.changes?.length?`
   - ${i.changes.join(`
   - `)}`:""}`).join(`
`);return`${Mt}
Các chỉ thị dưới đây do người dùng giao riêng cho từng AI Agent; hãy tuân thủ khi tiếp tục code:

${n}
`}function q(t){const e=new Error(t);return e.statusCode=400,e}async function ut({slug:t,agentId:e,prompt:n,parseText:i="",maxLen:a=600,mutate:s=null,skipParse:c=!1,baseDir:r=F}){const l=String(n||"").trim().slice(0,a);if(!l)throw q("Prompt trống — hãy nhập yêu cầu cho AI Agent.");const o=Me[e];if(!o)throw q(`AI Agent không tồn tại: ${e}`);const{target:d,slug:u}=R(t,r),m=h.join(d,"project.meta.json");if(!await T(m))throw new Error(`Không tìm thấy dự án "${u}".`);const g=JSON.parse(await b.readFile(m,"utf8")),p=g.blueprint;if(!p)throw new Error("Dự án chưa có bản phân tích AI — hãy chạy quy trình trước.");const x=Array.isArray(g.platforms)&&g.platforms.length?g.platforms:["android","windows"],w={at:new Date().toISOString(),agentId:e,agent:o.name,role:o.role,prompt:l,changes:[]};if(e==="AGENT-UX-03"){if(!c){const _=At(String(i||l).slice(0,8e3),p,x);p.uiSpec=_.uiSpec,w.changes=_.changesApplied}p.theme=p.uiSpec.theme,p.accentColor=p.uiSpec.accentColor}else e==="AGENT-BA-02"?(g.description=`${g.description} | ${l}`.slice(0,1500),p.requirementTrace=[...p.requirementTrace||[],{id:`ba-${Date.now().toString(36)}`,label:l,screen:"Chờ đội phát triển triển khai"}],w.changes=["Bổ sung yêu cầu nghiệp vụ vào đặc tả và ma trận truy vết"]):w.changes=[`Ghi nhận chỉ thị cho ${o.name} (${o.role}) vào kế hoạch lập trình và brief Antigravity`];typeof s=="function"&&s(p,w),p.agentDirectives=[...p.agentDirectives||[],w].slice(-40);const v=`[Chỉ thị ${o.name} • ${o.role}] ${l}`;p.programmingDirection=[...p.programmingDirection||[],v].slice(-20);const f=dt({name:g.name,slug:g.slug||u,safeId:g.safeId||vt(u),pkgSlug:u.replace(/[^a-z0-9]/g,"").slice(0,20)||"mrtapp",description:g.description,platforms:x,warrantyMonths:g.warrantyMonths,blueprint:p});f.domain=p.domain||f.domain,f.domainLabel=p.domainLabel||f.domainLabel;const k=bt(f,p);await b.mkdir(h.join(d,"ui-preview"),{recursive:!0}),await b.writeFile(h.join(d,"ui-preview","index.html"),k,"utf8"),await b.mkdir(h.join(d,"docs"),{recursive:!0}),await b.writeFile(h.join(d,"docs","PROGRAMMING_PLAN.md"),Bt(g.name,p,x),"utf8");const A=h.join(d,"ANTIGRAVITY_BRIEF.md");let S=await T(A)?await b.readFile(A,"utf8"):`# Antigravity Development Brief — ${g.name}
`;const P=S.indexOf(Mt);return P>=0&&(S=S.slice(0,P)),S=`${S.trimEnd()}
${Ft(p)}`,await b.writeFile(A,S,"utf8"),g.blueprint=p,g.previewUrl=`/preview/${u}/`,await b.writeFile(m,JSON.stringify(g,null,2),"utf8"),{ok:!0,slug:u,agentId:e,agent:o.name,entry:w,changes:w.changes,blueprint:p,previewHtml:k,previewUrl:`/preview/${u}/`,meta:g}}const $e=["android","windows","web","ios"];async function en({mode:t="design",slug:e="",name:n="",platforms:i=["android","windows"],prompt:a="",agentId:s="AGENT-UX-03",warrantyMonths:c=24,geminiApiKey:r="",baseDir:l=F}){const o=String(a||"").trim().slice(0,8e3);if(!o)throw q("Prompt trống — hãy gõ hoặc dán prompt vào Studio.");const d=o.replace(/\s+/g," ").slice(0,1500);if(t==="new"){const P=o.split(/\r?\n/).map(I=>I.trim()).find(Boolean)||"Ứng dụng từ Studio",_=(String(n||"").trim()||P.replace(/^[#>*\-\s]+/,"").slice(0,60)).trim()||"MRT Studio App",$=(Array.isArray(i)?i:[]).filter(I=>$e.includes(I)),y=$.length?$:["android","windows"],H=await at({name:_,description:d,platforms:y,warrantyMonths:c,geminiApiKey:r}),j=At(o,H,y),W=j.changesApplied.some(I=>!I.startsWith("Ghi nhận yêu cầu tùy biến"));W&&(H.uiSpec=j.uiSpec);const V=await ht({name:_,description:d,platforms:y,warrantyMonths:c,blueprint:H,baseDir:l}),E=await b.readFile(h.join(V.projectDir,"ui-preview","index.html"),"utf8");return{ok:!0,mode:t,slug:V.slug,blueprint:V.blueprint,previewHtml:E,previewUrl:V.previewUrl,meta:V.meta,changes:[`Tạo dự án "${_}" từ prompt (${o.length} ký tự) • ${H.domainLabel}`,`Phân tích ${H.uiSpec.screens.length} màn hình: ${H.uiSpec.screens.join(" • ")}`,...W?j.changesApplied:[]]}}if(!e)throw q('Chưa chọn dự án — hãy chọn dự án hoặc dùng "Tạo app mới từ prompt".');if(t==="design")return ut({slug:e,agentId:"AGENT-UX-03",prompt:o,parseText:o,maxLen:1200,baseDir:l});if(t==="agent")return ut({slug:e,agentId:s,prompt:o,parseText:o,maxLen:1200,baseDir:l});if(t!=="requirements")throw q(`Chế độ Studio không hợp lệ: ${t}`);const{target:u,slug:m}=R(e,l),g=h.join(u,"project.meta.json");if(!await T(g))throw new Error(`Không tìm thấy dự án "${m}".`);const p=JSON.parse(await b.readFile(g,"utf8")),x=p.blueprint||{},w=Array.isArray(p.platforms)&&p.platforms.length?p.platforms:["android","windows"],v=await at({name:p.name,description:d,platforms:w,warrantyMonths:p.warrantyMonths||24,geminiApiKey:r}),f=x.uiSpec||{};v.uiSpec={...v.uiSpec,theme:f.theme||v.uiSpec.theme,accentColor:f.accentColor||v.uiSpec.accentColor,layoutMode:f.layoutMode||v.uiSpec.layoutMode,radius:f.radius||v.uiSpec.radius,keySize:f.keySize||v.uiSpec.keySize,appIcon:f.appIcon||""},v.agentDirectives=x.agentDirectives||[],v.programmingDirection=[...v.programmingDirection||[],...v.agentDirectives.map(P=>`[Chỉ thị ${P.agent} • ${P.role}] ${P.prompt}`)].slice(-20);const k=(Number(x.revisionNumber)||1)+1;v.revisionNumber=k,v.revision=k,v.revisionSummary="Thay yêu cầu nghiệp vụ bằng prompt dán từ AI (giữ thiết kế đã duyệt)",v.revisionHistory=[...x.revisionHistory||[],{revision:k,at:new Date().toISOString(),note:v.revisionSummary,summary:v.revisionSummary,agents:["Minh Thư","Huy Hoàng"]}];const A=await ht({name:p.name,description:d,platforms:w,warrantyMonths:p.warrantyMonths||24,slugOverride:m,blueprint:v,baseDir:l}),S=await b.readFile(h.join(u,"ui-preview","index.html"),"utf8");return{ok:!0,mode:t,slug:m,blueprint:A.blueprint,previewHtml:S,previewUrl:A.previewUrl,meta:A.meta,changes:[v.revisionSummary,`Màn hình mới: ${v.uiSpec.screens.join(" • ")}`]}}async function nn({slug:t,request:e,apiKey:n="",model:i="",baseDir:a=F}){const s=String(e||"").trim().slice(0,1200);if(!s)throw q("Hãy mô tả phong cách/giao diện bạn muốn để Gemini thiết kế.");if(!t)throw q("Chưa chọn dự án — hãy chọn dự án trước khi nhờ Gemini thiết kế.");const{target:c}=R(t,a),r=h.join(c,"project.meta.json");if(!await T(r))throw new Error(`Không tìm thấy dự án "${t}".`);const l=JSON.parse(await b.readFile(r,"utf8"));if(!l.blueprint)throw new Error("Dự án chưa có bản phân tích AI.");const o=await Ot({request:s,blueprint:l.blueprint,apiKey:n,model:i}),d=await ut({slug:t,agentId:"AGENT-UX-03",prompt:`[Gemini] ${s}`,parseText:o.parsePrompt,maxLen:1200,baseDir:a});return d.gemini={summary:o.summary,theme:o.theme,accentColor:o.accent,radius:o.radius,keySize:o.keySize,layoutMode:o.layoutMode},d.changes=[`Gemini: ${o.summary}`,...d.changes||[]],d}const Oe={"image/png":"png","image/jpeg":"jpg","image/webp":"webp"};function Re(t){return t.length>8&&t[0]===137&&t[1]===80&&t[2]===78&&t[3]===71?"image/png":t.length>3&&t[0]===255&&t[1]===216?"image/jpeg":t.length>12&&t.slice(0,4).toString()==="RIFF"&&t.slice(8,12).toString()==="WEBP"?"image/webp":""}async function an({slug:t,data:e,baseDir:n=F}){const i=Buffer.from(String(e||"").replace(/^data:[^,]+,/,""),"base64");if(!i.length)throw q("Ảnh rỗng.");if(i.length>8*1024*1024)throw q("Ảnh quá lớn (tối đa 8MB).");const a=Re(i);if(!a)throw q("Chỉ nhận ảnh PNG, JPEG hoặc WebP.");const{target:s,slug:c}=R(t,n);if(!await T(h.join(s,"project.meta.json")))throw new Error(`Không tìm thấy dự án "${c}".`);const r=h.join(s,"ui-preview","assets");await b.mkdir(r,{recursive:!0});for(const u of await b.readdir(r))/^icon-/.test(u)&&await b.rm(h.join(r,u),{force:!0});const l=`icon-${Date.now().toString(36)}.${Oe[a]}`;await b.writeFile(h.join(r,l),i);const o=`assets/${l}`,d=await ut({slug:c,agentId:"AGENT-UX-03",prompt:"Dùng ảnh do Gemini tạo làm icon ứng dụng",skipParse:!0,baseDir:n,mutate:(u,m)=>{u.uiSpec={...u.uiSpec,appIcon:o},m.changes=["Đặt icon ứng dụng bằng ảnh Gemini (hiện trong giao diện và đóng gói vào bản Android khi build)"]}});return d.icon={path:o,bytes:i.length,mime:a},d}async function rn({slug:t="",includeProject:e=!1,baseDir:n=F,...i}){let a="";if(e&&t)try{const{target:s}=R(t,n),c=JSON.parse(await b.readFile(h.join(s,"project.meta.json"),"utf8")),r=c.blueprint||{},l=r.uiSpec||{};a=[`Tên ứng dụng: ${c.name}`,`Loại: ${r.domainLabel||c.domainLabel||""} • Nền tảng: ${(c.platforms||[]).join(", ")}`,`Màn hình: ${(l.screens||[]).join(" | ")}`,`Thiết kế hiện tại: nền ${l.theme||"dark"}, màu nhấn ${l.accentColor||""}, bo góc ${l.radius||"soft"}, cỡ chữ phím ${l.keySize||18}px, bố cục ${l.layoutMode||"standard"}`,`Yêu cầu gốc: ${String(c.description||"").slice(0,400)}`,...(r.agentDirectives||[]).slice(-4).map(o=>`Chỉ thị ${o.agent}: ${String(o.prompt).slice(0,120)}`)].join(`
`)}catch{}return Rt({...i,context:a})}export{Me as AGENT_ROSTER,st as DEFAULT_APK_START_EXE,F as DEFAULT_PROJECTS_DIR,lt as LOCAL_ONLY,Ve as analyzeProjectRequirement,ut as applyAgentPrompt,nn as applyGeminiDesign,en as applyStudioPrompt,De as buildProject,qe as captureMuMuScreen,Ze as consolidateToCodeRoom,Xe as dispatchCloudBuildViaGh,rn as geminiChat,ln as geminiConfigured,cn as generateGeminiBrief,dn as generateGeminiImage,Qe as getProjectCodeBundle,Dt as getToolchainStatus,Ke as launchProjectTest,un as listGeminiModels,Je as listProjects,Ue as openProjectFolder,tn as openProjectInAntigravity,pn as probeGeminiModelsQuota,ze as pushProjectToGithub,We as resolveReleaseFilePath,Ye as reviseProject,an as saveProjectIcon,ht as scaffoldProject,hn as testGemini};
