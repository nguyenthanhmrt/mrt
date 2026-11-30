// Tùy chỉnh giao diện kính lỏng: người xem tự chỉnh độ mờ, độ đặc, viền, bo góc, ánh sáng nền, màu nhấn... Lưu trong trình duyệt.
(function () {
  'use strict';
  var KEY = 'nt_glass_v1';
  var DEF = { blur: 18, alpha: 66, line: 15, radius: 20, glow: 100, pair: 0, custom: '', bg: 0, reduce: false };
  var PRESETS = {
    'Mặc định': DEF,
    'Kính trong': { blur: 26, alpha: 38, line: 28, radius: 24, glow: 130, pair: 0, custom: '', bg: 0, reduce: false },
    'Kính mờ đậm': { blur: 34, alpha: 84, line: 12, radius: 18, glow: 70, pair: 1, custom: '', bg: 1, reduce: false },
    'Tương phản cao': { blur: 12, alpha: 90, line: 40, radius: 14, glow: 40, pair: 4, custom: '', bg: 2, reduce: true },
  };
  var PAIRS = [
    { n: 'Xanh dương · Tím', a: '#38bdf8', b: '#8b5cf6' },
    { n: 'Lục · Xanh ngọc', a: '#34d399', b: '#22d3ee' },
    { n: 'Cam · Hồng', a: '#fb923c', b: '#f472b6' },
    { n: 'Hồng · Tím', a: '#f472b6', b: '#a78bfa' },
    { n: 'Vàng · Cam', a: '#fbbf24', b: '#fb923c' },
    { n: 'Đỏ · Cam', a: '#f87171', b: '#fb923c' },
  ];
  var BGS = [
    { n: 'Đêm xanh', c1: '#060a14', c2: '#0b1222' },
    { n: 'Tím than', c1: '#0b0716', c2: '#150d2a' },
    { n: 'Đen thuần', c1: '#000000', c2: '#05070d' },
  ];


  var LANG = (document.documentElement.lang || 'vi').slice(0, 2);
  var TR = {
    en: { 'Tùy chỉnh giao diện kính lỏng': 'Customise the liquid-glass look', 'Tùy chỉnh kính': 'Glass settings', 'Tùy chỉnh kính lỏng': 'Liquid-glass settings', 'Mẫu nhanh': 'Quick presets', 'Mặc định': 'Default', 'Kính trong': 'Clear glass', 'Kính mờ đậm': 'Frosted glass', 'Tương phản cao': 'High contrast', 'Chất liệu kính': 'Glass material', 'Độ mờ': 'Blur', 'Độ đặc': 'Opacity', 'Viền sáng': 'Edge light', 'Bo góc': 'Corner radius', 'Ánh sáng nền': 'Background glow', 'Màu nhấn': 'Accent colour', 'Nền': 'Background', 'Đêm xanh': 'Blue night', 'Tím than': 'Deep violet', 'Đen thuần': 'Pure black', 'Giảm chuyển động': 'Reduce motion', 'Đặt lại': 'Reset', 'Tự lưu trên trình duyệt của bạn': 'Saved in your browser', 'Chọn màu riêng': 'Pick your own colour', 'Đóng': 'Close', 'Xanh dương · Tím': 'Blue · Violet', 'Lục · Xanh ngọc': 'Green · Teal', 'Cam · Hồng': 'Orange · Pink', 'Hồng · Tím': 'Pink · Violet', 'Vàng · Cam': 'Yellow · Orange', 'Đỏ · Cam': 'Red · Orange', 'Kính quá trong và mờ ít — chữ có thể khó đọc. Tăng “Độ đặc” hoặc “Độ mờ”.': 'The glass is very clear with little blur — text may be hard to read. Raise “Opacity” or “Blur”.' },
    zh: { 'Tùy chỉnh giao diện kính lỏng': '自定义液态玻璃外观', 'Tùy chỉnh kính': '玻璃设置', 'Tùy chỉnh kính lỏng': '液态玻璃设置', 'Mẫu nhanh': '快速预设', 'Mặc định': '默认', 'Kính trong': '通透玻璃', 'Kính mờ đậm': '磨砂玻璃', 'Tương phản cao': '高对比度', 'Chất liệu kính': '玻璃质感', 'Độ mờ': '模糊度', 'Độ đặc': '不透明度', 'Viền sáng': '边缘光', 'Bo góc': '圆角', 'Ánh sáng nền': '背景光晕', 'Màu nhấn': '强调色', 'Nền': '背景', 'Đêm xanh': '蓝夜', 'Tím than': '深紫', 'Đen thuần': '纯黑', 'Giảm chuyển động': '减少动态效果', 'Đặt lại': '重置', 'Tự lưu trên trình duyệt của bạn': '自动保存在你的浏览器中', 'Chọn màu riêng': '自选颜色', 'Đóng': '关闭', 'Xanh dương · Tím': '蓝 · 紫', 'Lục · Xanh ngọc': '绿 · 青', 'Cam · Hồng': '橙 · 粉', 'Hồng · Tím': '粉 · 紫', 'Vàng · Cam': '黄 · 橙', 'Đỏ · Cam': '红 · 橙', 'Kính quá trong và mờ ít — chữ có thể khó đọc. Tăng “Độ đặc” hoặc “Độ mờ”.': '玻璃过于通透且模糊不足——文字可能难以阅读。请调高“不透明度”或“模糊度”。' },
  };
  function trText(root) {
    var d = TR[LANG]; if (!d) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, nodes = [];
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (x) { var k = x.nodeValue.trim(); if (d[k]) x.nodeValue = x.nodeValue.replace(k, d[k]); });
    [root].concat(Array.prototype.slice.call(root.querySelectorAll('[aria-label],[title]'))).forEach(function (el) {
      ['aria-label', 'title'].forEach(function (a) { var v = el.getAttribute && el.getAttribute(a); if (v && d[v]) el.setAttribute(a, d[v]); });
    });
  }

  var st;
  try { st = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { st = Object.assign({}, DEF); }

  function rgb(hex) { var m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) return '56,189,248'; var n = parseInt(m[1], 16); return (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255); }
  function shift(hex, deg) { // dời sắc độ để có màu thứ hai khi người dùng tự chọn
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s, l = (mx + mn) / 2, d = mx - mn;
    if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } else s = 0;
    h = (h + deg) % 360; var f = function (k) { var a = s * Math.min(l, 1 - l), t = (k + h / 30) % 12; var c = l - a * Math.max(-1, Math.min(t - 3, 9 - t, 1)); return Math.round(c * 255).toString(16).padStart(2, '0'); };
    return '#' + f(0) + f(8) + f(4);
  }
  function colors() {
    if (st.custom) return { a: st.custom, b: shift(st.custom, 55) };
    return PAIRS[st.pair] || PAIRS[0];
  }
  function apply() {
    var r = document.documentElement.style, c = colors(), bg = BGS[st.bg] || BGS[0];
    r.setProperty('--blur', st.blur + 'px');
    r.setProperty('--ga', (st.alpha / 100).toFixed(2));
    r.setProperty('--la', (st.line / 100).toFixed(2));
    r.setProperty('--r', st.radius + 'px');
    r.setProperty('--glow', (st.glow / 100).toFixed(2));
    r.setProperty('--a', c.a); r.setProperty('--b', c.b);
    r.setProperty('--a-rgb', rgb(c.a)); r.setProperty('--b-rgb', rgb(c.b));
    r.setProperty('--bg', bg.c1); r.setProperty('--bg2', bg.c2);
    document.documentElement.classList.toggle('reduce', !!st.reduce);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } }
  apply(); // áp dụng ngay khi tải, trước khi vẽ

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'glass-fab glass'; btn.id = 'glass-fab';
    btn.setAttribute('aria-label', 'Tùy chỉnh giao diện kính lỏng'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.5-.3-.9-.5-1.3-.3-.4-.4-1 .1-1.5.4-.4.9-.4 1.5-.4H17a4 4 0 0 0 4-4c0-4.4-4-9.2-9-9.2z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/></svg><span>Tùy chỉnh kính</span>';
    var p = document.createElement('div');
    p.id = 'glass-panel'; p.className = 'glass-panel glass'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Tùy chỉnh giao diện kính lỏng'); p.hidden = true;
    var slider = function (k, label, min, max, unit) { return '<label class="gp-row"><span>' + label + '<b data-v="' + k + '"></b></span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="1"></label>'; };
    p.innerHTML = '<div class="gp-head"><b>Tùy chỉnh kính lỏng</b><button type="button" class="gp-x" aria-label="Đóng">×</button></div>' +
      '<div class="gp-sec">Mẫu nhanh</div><div class="gp-chips">' + Object.keys(PRESETS).map(function (n) { return '<button type="button" class="chip" data-preset="' + n + '">' + n + '</button>'; }).join('') + '</div>' +
      '<div class="gp-sec">Chất liệu kính</div>' + slider('blur', 'Độ mờ', 0, 40) + slider('alpha', 'Độ đặc', 30, 95) + slider('line', 'Viền sáng', 4, 45) + slider('radius', 'Bo góc', 6, 32) + slider('glow', 'Ánh sáng nền', 0, 150) +
      '<div class="gp-sec">Màu nhấn</div><div class="gp-sw">' + PAIRS.map(function (c, i) { return '<button type="button" class="sw" data-pair="' + i + '" title="' + c.n + '" style="background:linear-gradient(135deg,' + c.a + ',' + c.b + ')"></button>'; }).join('') + '<label class="sw custom" title="Chọn màu riêng"><input type="color" id="gp-color" value="#38bdf8"></label></div>' +
      '<div class="gp-sec">Nền</div><div class="gp-chips">' + BGS.map(function (b, i) { return '<button type="button" class="chip" data-bg="' + i + '">' + b.n + '</button>'; }).join('') + '</div>' +
      '<label class="gp-check"><input type="checkbox" id="gp-reduce"> Giảm chuyển động</label>' +
      '<p class="gp-warn" id="gp-warn" hidden>Kính quá trong và mờ ít — chữ có thể khó đọc. Tăng “Độ đặc” hoặc “Độ mờ”.</p>' +
      '<div class="gp-foot"><button type="button" class="btn sm" id="gp-reset">Đặt lại</button><span>Tự lưu trên trình duyệt của bạn</span></div>';
    trText(btn); trText(p);
    document.body.appendChild(btn); document.body.appendChild(p);

    var q = function (s) { return p.querySelector(s); }, qa = function (s) { return Array.prototype.slice.call(p.querySelectorAll(s)); };
    function sync() {
      qa('input[type=range]').forEach(function (i) { i.value = st[i.dataset.k]; var v = q('[data-v="' + i.dataset.k + '"]'); if (v) v.textContent = ' ' + st[i.dataset.k] + (i.dataset.k === 'blur' || i.dataset.k === 'radius' ? 'px' : '%'); });
      qa('[data-pair]').forEach(function (b) { b.classList.toggle('on', !st.custom && +b.dataset.pair === st.pair); });
      q('.sw.custom').classList.toggle('on', !!st.custom); if (st.custom) q('#gp-color').value = st.custom;
      qa('[data-bg]').forEach(function (b) { b.classList.toggle('on', +b.dataset.bg === st.bg); });
      q('#gp-reduce').checked = !!st.reduce;
      qa('[data-preset]').forEach(function (b) { var pr = PRESETS[b.dataset.preset]; b.classList.toggle('on', Object.keys(DEF).every(function (k) { return pr[k] === st[k]; })); });
      q('#gp-warn').hidden = !(st.alpha < 48 && st.blur < 14);
    }
    function change() { apply(); save(); sync(); }
    p.addEventListener('input', function (e) { var t = e.target; if (t.dataset && t.dataset.k) { st[t.dataset.k] = +t.value; change(); } else if (t.id === 'gp-color') { st.custom = t.value; change(); } });
    p.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.preset) st = Object.assign({}, DEF, PRESETS[t.dataset.preset]);
      else if (t.dataset.pair != null) { st.pair = +t.dataset.pair; st.custom = ''; }
      else if (t.dataset.bg != null) st.bg = +t.dataset.bg;
      else if (t.id === 'gp-reset') st = Object.assign({}, DEF);
      else if (t.classList.contains('gp-x')) { toggle(false); return; }
      else return;
      change();
    });
    q('#gp-reduce').addEventListener('change', function (e) { st.reduce = e.target.checked; change(); });
    function toggle(open) { p.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false'); if (open) sync(); }
    btn.addEventListener('click', function () { toggle(p.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) { toggle(false); btn.focus(); } });
    sync();
  });
})();
