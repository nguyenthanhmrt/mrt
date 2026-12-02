// Trợ lý AI Đa Model của Nguyễn Thanh (đa ngôn ngữ):
// 1. Ưu tiên gọi các model AI được Admin bật trên server (Gemini, GPT, Claude, DeepSeek, Groq, OpenRouter, Grok...) qua Cloudflare Worker — khách không cần API key.
// 2. Hỗ trợ khách tự chọn model AI ngay trên giao diện (nếu Admin bật cho phép chuyển model).
// 3. Dự phòng: dùng API key Gemini cá nhân (lưu trong trình duyệt) hoặc bộ trả lời có sẵn (offline KB).
(function () {
  'use strict';
  var S = window.SITE || {};
  var LANG = (window.NT_I18N && window.NT_I18N.lang) || 'vi';
  var AI_API = (S.aiApi || S.analytics || '').replace(/\/+$/, '');
  var LS_KEY = 'nt_gemini_key', LS_MODEL = 'nt_gemini_model', LS_SERVER_MODEL = 'nt_ai_model_id', LS_VID = 'nt_vid';
  var ZALO = S.zalo || 'https://zalo.me/0918499779', PHONE = S.phone || '0918 499 779';
  var HOME = LANG === 'vi' ? '' : '../';
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fold = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
  function fmt(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)，。）])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/(^|[^\w\/.\-"=])(\/(?:en\/|zh\/)?[a-z0-9\-]+\.html(?:#[\w-]+)?|\/mrt-soft-hub\/)/g, function (m, p, u) { var href = /mrt-soft-hub/.test(u) ? HOME + 'mrt-soft-hub/?lang=' + LANG : u.replace(/^\/(en\/|zh\/)?/, ''); return p + '<a href="' + href + '">' + u + '</a>'; });
  }

  function getVid() {
    try {
      var v = localStorage.getItem(LS_VID);
      if (!v) {
        v = (Math.random().toString(36).slice(2) + Date.now().toString(36)).slice(0, 20);
        localStorage.setItem(LS_VID, v);
      }
      return v;
    } catch (e) { return ''; }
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

  /* ---------- Chế độ Server Multi-Model (quản lý bởi Admin) ---------- */
  var serverState = { loaded: false, models: [], defaultModelId: null, allowModelSwitch: true, allowByok: true };
  var selectedModelId = '';
  try { selectedModelId = localStorage.getItem(LS_SERVER_MODEL) || ''; } catch (e) {}
  var listeners = [];

  function notifyAll() {
    listeners.forEach(function (fn) { try { fn(); } catch (e) {} });
  }

  function fetchServerModels() {
    if (!AI_API) return Promise.resolve(serverState);
    return fetch(AI_API + '/api/ai/models', { method: 'GET' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && d.ok && Array.isArray(d.models)) {
          serverState.loaded = true;
          serverState.models = d.models;
          serverState.defaultModelId = d.defaultModelId || (d.models[0] ? d.models[0].id : null);
          serverState.allowModelSwitch = d.allowModelSwitch !== false;
          serverState.allowByok = d.allowByok !== false;
          var valid = selectedModelId === '__byok__'
            ? !!localStorage.getItem(LS_KEY)
            : d.models.some(function (m) { return m.id === selectedModelId; });
          if (!valid) selectedModelId = serverState.defaultModelId || '';
          notifyAll();
        }
        return serverState;
      })
      .catch(function () { return serverState; });
  }

  function askServer(history, modelId) {
    return fetch(AI_API + '/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modelId: modelId || serverState.defaultModelId, history: history.slice(-12), lang: LANG, vid: getVid() }),
    })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (!r.ok || !d.ok) throw new Error(d.error || (T.eHttp + r.status));
          return { text: d.text, modelName: (d.model && d.model.name) || '' };
        });
      });
  }

  /* ---------- Chế độ BYOK Gemini trực tiếp (tùy chọn của khách) ---------- */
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
        return { text: t, modelName: model };
      });
    });
  }

  function getActiveServerModel() {
    if (!serverState.models.length) return null;
    if (selectedModelId === '__byok__') return null;
    return serverState.models.find(function (m) { return m.id === selectedModelId; })
      || serverState.models.find(function (m) { return m.id === serverState.defaultModelId; })
      || serverState.models[0];
  }

  function mount(root) {
    var msgs = root.querySelector('.msgs'), form = root.querySelector('.ask'), input = form.querySelector('input'), mode = root.querySelector('[data-mode]');
    var keyBox = root.querySelector('details.keybox');
    var keyIn = root.querySelector('[data-key]'), keySave = root.querySelector('[data-keysave]'), keyClear = root.querySelector('[data-keyclear]');
    var hist = [], busy = false;

    // Tạo bộ chọn Model AI ngay trong khung chat
    var selWrap = document.createElement('div');
    selWrap.className = 'ai-model-wrap';
    selWrap.hidden = true;
    var sel = document.createElement('select');
    sel.className = 'ai-model-sel';
    sel.setAttribute('aria-label', 'AI Model');
    selWrap.appendChild(sel);
    if (mode && mode.parentNode) {
      var ctrl = document.createElement('div');
      ctrl.className = 'ai-ctrl';
      mode.parentNode.insertBefore(ctrl, mode);
      ctrl.appendChild(selWrap);
      ctrl.appendChild(mode);
    }

    sel.addEventListener('change', function () {
      selectedModelId = sel.value;
      try { localStorage.setItem(LS_SERVER_MODEL, selectedModelId); } catch (e) {}
      notifyAll();
    });

    function syncUI() {
      var hasServer = serverState.models.length > 0;
      var hasByok = !!localStorage.getItem(LS_KEY);
      if (keyBox) keyBox.hidden = hasServer && !serverState.allowByok;

      var showSelect = hasServer && serverState.allowModelSwitch && (serverState.models.length > 1 || hasByok);
      selWrap.hidden = !showSelect;
      if (showSelect) {
        var html = serverState.models.map(function (m) {
          var lbl = m.name + (m.badge ? ' · ' + m.badge : '');
          return '<option value="' + esc(m.id) + '">' + esc(lbl) + '</option>';
        }).join('');
        if (hasByok && serverState.allowByok) {
          html += '<option value="__byok__">' + esc(T.live || 'Gemini (Key cá nhân)') + '</option>';
        }
        sel.innerHTML = html;
        if (selectedModelId) sel.value = selectedModelId;
      }

      if (mode) {
        var active = getActiveServerModel();
        if (active) {
          mode.textContent = active.name;
          mode.className = 'badge live';
        } else if (hasByok) {
          mode.textContent = T.live || 'Gemini';
          mode.className = 'badge live';
        } else {
          mode.textContent = T.badge || 'Preset';
          mode.className = 'badge';
        }
      }
    }

    function add(r, t, tag) {
      var d = document.createElement('div');
      d.className = 'msg ' + r;
      d.innerHTML = (r === 'u' ? esc(t) : fmt(t)) + (tag ? '<span class="msg-tag">' + esc(tag) + '</span>' : '');
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
      return d;
    }

    function ask(q, intent) {
      q = (q || '').trim(); if (!q || busy) return;
      busy = true; add('u', q); hist.push({ r: 'u', t: q });
      var key = localStorage.getItem(LS_KEY);
      var activeModel = getActiveServerModel();
      var th = add('a', '…');
      var p;
      if (activeModel) {
        p = askServer(hist, activeModel.id);
      } else if (key) {
        p = gemini(hist, key);
      } else {
        p = new Promise(function (res) { setTimeout(function () { res({ text: local(q, intent), modelName: '' }); }, 350); });
      }
      p.then(function (res) {
        th.innerHTML = fmt(res.text) + (res.modelName ? '<span class="msg-tag">' + esc(res.modelName) + '</span>' : '');
        hist.push({ r: 'a', t: res.text });
      })
        .catch(function (e) {
          th.className = 'msg sys';
          th.textContent = (T.note || '') + e.message + (T.fallbackSuffix || '');
          var t = local(q, intent);
          add('a', t);
          hist.push({ r: 'a', t: t });
        })
        .then(function () { busy = false; msgs.scrollTop = msgs.scrollHeight; });
    }

    form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });
    root.querySelectorAll('[data-q]').forEach(function (b) { b.addEventListener('click', function () { ask(b.getAttribute('data-q'), b.getAttribute('data-intent')); }); });
    if (keySave) keySave.addEventListener('click', function () {
      var v = keyIn.value.trim(); if (!v) return;
      localStorage.setItem(LS_KEY, v); localStorage.removeItem(LS_MODEL); keyIn.value = '';
      if (!serverState.models.length) selectedModelId = '__byok__';
      notifyAll(); add('sys', T.saved);
    });
    if (keyClear) keyClear.addEventListener('click', function () {
      localStorage.removeItem(LS_KEY); localStorage.removeItem(LS_MODEL);
      if (selectedModelId === '__byok__') selectedModelId = serverState.defaultModelId || '';
      notifyAll(); add('sys', T.removed);
    });

    listeners.push(syncUI);
    add('a', T.hello);
    syncUI();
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

  fetchServerModels();
})();
