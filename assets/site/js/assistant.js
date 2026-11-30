// Trợ lý AI của Nguyễn Thanh (vi / en / zh): trả lời có sẵn (không cần khóa) + chế độ Gemini trực tiếp khi khách dán API key của họ.
// Khóa chỉ lưu trong trình duyệt của khách (localStorage), gửi thẳng tới Google, không qua máy chủ nào khác.
(function () {
  'use strict';
  var S = window.SITE || {};
  var LANG = (window.NT_I18N && window.NT_I18N.lang) || 'vi';
  var LS_KEY = 'nt_gemini_key', LS_MODEL = 'nt_gemini_model';
  var ZALO = S.zalo || 'https://zalo.me/0918499779', PHONE = S.phone || '0918 499 779';
  var HOME = LANG === 'vi' ? '' : '../';          // tiền tố tới thư mục gốc
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fold = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
  function fmt(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)，。）])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/(^|[^\w\/.\-"=])(\/(?:en\/|zh\/)?[a-z0-9\-]+\.html(?:#[\w-]+)?|\/mrt-soft-hub\/)/g, function (m, p, u) { var href = /mrt-soft-hub/.test(u) ? HOME + 'mrt-soft-hub/?lang=' + LANG : u.replace(/^\/(en\/|zh\/)?/, ''); return p + '<a href="' + href + '">' + u + '</a>'; });
  }

  var I = window.NT_I18N || {};
  var T = I.a || {};
  var KB = (I.kb || []).map(function (e) { return { id: e.id, k: e.keys || [], a: String(e.answer || '').replace(/\{ZALO\}/g, ZALO).replace(/\{PHONE\}/g, PHONE) }; });
  function local(q, intent) {
    if (intent) for (var n = 0; n < KB.length; n++) if (KB[n].id === intent) return KB[n].a;
    var f = fold(q);
    for (var i = 0; i < KB.length; i++) for (var j = 0; j < KB[i].k.length; j++) if (f.indexOf(fold(KB[i].k[j])) >= 0) return KB[i].a;
    return T.fallback;
  }

  var SYSTEM = 'Bạn là trợ lý trên website nguyenthanhazt.tech của Nguyễn Thanh (MRT SYSTEM), người cung cấp giải pháp CNTT & AI tại TP.HCM. Trả lời ngắn gọn, thân thiện. ' +
    'Hãy trả lời bằng ' + (I.sys || 'Vietnamese') + ' (the visitor\'s language). ' +
    'Chỉ nói về các dự án sau, không bịa thêm: (1) Multi-Agent AI Pipeline (MRT SOFT HUB): văn phòng 3D với nhiều AI Agent phân tích, thiết kế, viết code, QA và nghiệm thu để tạo ứng dụng Windows/Android/Web; demo /mrt-soft-hub/. ' +
    '(2) Trợ lý AI Desktop VoiceAI Assistant Ultra: điều khiển Windows bằng giọng nói tiếng Việt, Screen-Vision, Tauri + React + Gemini. (3) Trợ lý 3D Hologram J.A.R.V.I.S. (4) Công cụ tự động hóa sáng tạo nội dung & chỉnh sửa ảnh AI. (5) Cầu nối OriginOS (Đảo nguyên tử) và công cụ quản lý pin Android–PC. ' +
    'Nếu khách muốn thuê làm phần mềm/trợ lý AI may đo hoặc báo giá, hướng họ nhắn Zalo 0918 499 779. Câu hỏi ngoài phạm vi thì trả lời ngắn gọn rồi gợi ý quay lại chủ đề dự án/AI.';

  var modelCache = null;
  function pickModel(key) {
    var saved = localStorage.getItem(LS_MODEL);
    if (saved) return Promise.resolve(saved);
    if (modelCache) return modelCache;
    modelCache = fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { headers: { 'x-goog-api-key': key } })
      .then(function (r) { if (!r.ok) throw new Error(r.status === 400 || r.status === 403 ? T.eAuth : T.eList + r.status + ').'); return r.json(); })
      .then(function (d) {
        var ok = (d.models || []).filter(function (m) {
          return /generateContent/.test((m.supportedGenerationMethods || []).join(',')) && /gemini/i.test(m.name) && !/image|tts|live|embed|audio|robotics|computer|vision|exp|thinking|learnlm|gemma/i.test(m.name) && /flash/i.test(m.name);
        }).map(function (m) { return m.name.replace('models/', ''); });
        var score = function (n) { var v = n.match(/(\d+)(?:\.(\d+))?/); return v ? (+v[1]) * 100 + (+(v[2] || 0)) * 10 - (/lite/.test(n) ? 3 : 0) - (/preview/.test(n) ? 1 : 0) : 0; };
        ok.sort(function (a, b) { return score(b) - score(a); });
        if (!ok.length) throw new Error(T.eNone);
        localStorage.setItem(LS_MODEL, ok[0]);
        return ok[0];
      });
    modelCache.catch(function () { modelCache = null; });
    return modelCache;
  }
  function gemini(history, key) {
    return pickModel(key).then(function (model) {
      return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents: history.slice(-10).map(function (m) { return { role: m.r === 'u' ? 'user' : 'model', parts: [{ text: m.t }] }; }), generationConfig: { temperature: 0.6, maxOutputTokens: 700 } }),
      }).then(function (r) {
        if (r.status === 429) throw new Error(T.eQuota);
        if (r.status === 400 || r.status === 403) { localStorage.removeItem(LS_MODEL); throw new Error(T.eDenied); }
        if (!r.ok) throw new Error(T.eHttp + r.status);
        return r.json();
      }).then(function (d) {
        var t = ((((d.candidates || [])[0] || {}).content || {}).parts || []).map(function (p) { return p.text || ''; }).join('').trim();
        if (!t) throw new Error(T.eEmpty);
        return t;
      });
    });
  }

  function mount(root) {
    var msgs = root.querySelector('.msgs'), form = root.querySelector('.ask'), input = form.querySelector('input'), mode = root.querySelector('[data-mode]');
    var keyIn = root.querySelector('[data-key]'), keySave = root.querySelector('[data-keysave]'), keyClear = root.querySelector('[data-keyclear]');
    var hist = [], busy = false;
    function badge() { var on = !!localStorage.getItem(LS_KEY); if (mode) { mode.textContent = on ? T.live : T.badge; mode.className = 'badge' + (on ? ' live' : ''); } }
    function add(r, t) {
      var d = document.createElement('div'); d.className = 'msg ' + r; d.innerHTML = r === 'u' ? esc(t) : fmt(t); msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
    }
    function ask(q, intent) {
      q = (q || '').trim(); if (!q || busy) return;
      busy = true; add('u', q); hist.push({ r: 'u', t: q });
      var key = localStorage.getItem(LS_KEY), th = add('a', '…');
      var p = key ? gemini(hist, key) : new Promise(function (res) { setTimeout(function () { res(local(q, intent)); }, 350); });
      p.then(function (t) { th.innerHTML = fmt(t); hist.push({ r: 'a', t: t }); })
        .catch(function (e) { th.className = 'msg sys'; th.textContent = T.note + e.message + T.fallbackSuffix; var t = local(q, intent); add('a', t); hist.push({ r: 'a', t: t }); })
        .then(function () { busy = false; msgs.scrollTop = msgs.scrollHeight; });
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });
    root.querySelectorAll('[data-q]').forEach(function (b) { b.addEventListener('click', function () { ask(b.getAttribute('data-q'), b.getAttribute('data-intent')); }); });
    if (keySave) keySave.addEventListener('click', function () { var v = keyIn.value.trim(); if (!v) return; localStorage.setItem(LS_KEY, v); localStorage.removeItem(LS_MODEL); keyIn.value = ''; badge(); add('sys', T.saved); });
    if (keyClear) keyClear.addEventListener('click', function () { localStorage.removeItem(LS_KEY); localStorage.removeItem(LS_MODEL); badge(); add('sys', T.removed); });
    add('a', T.hello);
    badge();
    return { ask: ask };
  }

  var bar = document.getElementById('ai-bar'), drawer = document.getElementById('chat-drawer');
  if (bar) mount(bar);
  var dChat = null;
  function openDrawer() {
    if (!drawer) return;
    if (!dChat) dChat = mount(drawer);
    drawer.classList.add('open');
    var i = drawer.querySelector('.ask input'); if (i) setTimeout(function () { i.focus(); }, 50);
  }
  document.querySelectorAll('[data-open-chat]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); openDrawer(); }); });
  var x = drawer && drawer.querySelector('.x'); if (x) x.addEventListener('click', function () { drawer.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer) drawer.classList.remove('open'); });
  if (location.hash === '#chat') openDrawer();
})();
