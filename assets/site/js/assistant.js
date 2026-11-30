// Trợ lý AI của Nguyễn Thanh: trả lời có sẵn (không cần khóa) + chế độ Gemini trực tiếp khi khách dán API key của họ.
// Khóa chỉ lưu trong trình duyệt của khách (localStorage), gửi thẳng tới Google, không qua máy chủ nào khác.
(function () {
  'use strict';
  var S = window.SITE || {};
  var LS_KEY = 'nt_gemini_key', LS_MODEL = 'nt_gemini_model';
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fold = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
  function fmt(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/(^|\s)(\/[a-z0-9\-]+\.html(?:#[\w-]+)?|\/mrt-soft-hub\/)/g, '$1<a href="$2">$2</a>');
  }

  var KB = [
    { k: ['cong cu ai', 'toi uu quy trinh', 'goi y cong cu', 'tool ai', 'nen dung ai nao'],
      a: 'Mình gợi ý theo từng khâu công việc:\n• **Viết & nghiên cứu:** một trợ lý hội thoại mạnh (ChatGPT/Claude/Gemini) + NotebookLM hoặc Perplexity để tra cứu có nguồn.\n• **Lập trình:** trợ lý code trong IDE (Cursor, Copilot, Antigravity) để viết nhanh và refactor.\n• **Hình ảnh & video:** Midjourney / Runway cho ý tưởng, rồi chỉnh sửa lại bằng công cụ quen thuộc.\n• **Tự động hóa:** n8n hoặc Make nối các bước lặp lại thành quy trình tự chạy.\nXem bảng lọc theo nhu cầu tại /ai-hub.html#ranking' },
    { k: ['multi-agent', 'multi agent', 'da tac tu', 'kien truc', 'pipeline', 'hoat dong ra sao'],
      a: 'Hệ thống Multi-Agent của mình mô phỏng một công ty phần mềm thu nhỏ trong văn phòng 3D:\n1. **Phân tích (BA)** đọc yêu cầu và chốt hướng lập trình.\n2. **Kiến trúc sư & UX/UI** dựng khung code và giao diện xem trước.\n3. **Tech Lead + Android/Windows/Backend** viết mã theo module.\n4. **QA** build & kiểm thử.\n5. **Cổng nghiệm thu:** bạn xem giao diện thật — đạt thì Leader tổng hợp vào Phòng Code, chưa đạt thì các agent sửa lại theo góp ý.\nXem chi tiết: /projects.html#multi-agent — dùng thử: /mrt-soft-hub/' },
    { k: ['may do', 'nhan lam', 'thue', 'hop tac', 'bao gia', 'gia', 'chi phi', 'phat trien phan mem', 'lam phan mem'],
      a: 'Nguyễn Thanh nhận phát triển phần mềm / trợ lý AI / tự động hóa may đo:\n1. **Tiếp nhận** yêu cầu & mục tiêu.\n2. **Prototype giao diện** để bạn xem trước.\n3. **Build & kiểm thử** trên thiết bị thật.\n4. **Bàn giao & bảo hành.**\nNhắn Zalo để trao đổi và báo giá: ' + (S.zalo || 'https://zalo.me/0918499779') },
    { k: ['lien he', 'zalo', 'sdt', 'so dien thoai', 'email', 'goi'],
      a: 'Cách nhanh nhất là nhắn Zalo ' + (S.phone || '0918 499 779') + ': ' + (S.zalo || 'https://zalo.me/0918499779') },
    { k: ['giong noi', 'voice', 'tro ly ao', 'desktop', 'screen'],
      a: 'Trợ lý AI Desktop (VoiceAI Assistant Ultra) điều khiển Windows bằng giọng nói tiếng Việt, nhìn màn hình (Screen-Vision) để tự thao tác, dùng Gemini và có giọng đọc CIT Voice chạy offline. Chi tiết: /projects.html#desktop-ai' },
    { k: ['du an', 'san pham', 'projects'],
      a: 'Ba dự án mũi nhọn: **Multi-Agent AI Pipeline**, **Trợ lý AI Desktop (Screen-Vision & Giọng nói)** và **bộ tiện ích OriginOS + Pin Android–PC**. Xem tất cả tại /projects.html' },
  ];
  var FALLBACK = 'Mình là trợ lý giới thiệu về Nguyễn Thanh và các dự án AI. Hãy thử hỏi: “Kiến trúc Multi-Agent hoạt động ra sao?”, “Gợi ý công cụ AI cho quy trình làm việc”, hoặc “Nhận phần mềm may đo thế nào?”.\nĐể hỏi tự do bằng Gemini, mở mục “Dùng Gemini trực tiếp” bên dưới và dán API key của bạn.';

  function local(q) {
    var f = fold(q);
    for (var i = 0; i < KB.length; i++) for (var j = 0; j < KB[i].k.length; j++) if (f.indexOf(KB[i].k[j]) >= 0) return KB[i].a;
    return FALLBACK;
  }

  var SYSTEM = 'Bạn là trợ lý trên website nguyenthanhazt.tech của Nguyễn Thanh (MRT SYSTEM), cung cấp giải pháp CNTT & AI tại TP.HCM. Trả lời ngắn gọn, thân thiện bằng tiếng Việt. ' +
    'Chỉ nói về các dự án sau, không bịa thêm: (1) Multi-Agent AI Pipeline (MRT SOFT HUB): văn phòng 3D với nhiều AI Agent phân tích, thiết kế, viết code, QA và nghiệm thu để tạo ứng dụng Windows/Android/Web; demo /mrt-soft-hub/. ' +
    '(2) Trợ lý AI Desktop VoiceAI Assistant Ultra: điều khiển Windows bằng giọng nói tiếng Việt, Screen-Vision, Tauri + React + Gemini. (3) Trợ lý 3D Hologram J.A.R.V.I.S. (4) Công cụ tự động hóa sáng tạo nội dung & chỉnh sửa ảnh AI. (5) Cầu nối OriginOS (Đảo nguyên tử) và công cụ quản lý pin Android–PC. ' +
    'Nếu khách muốn thuê làm phần mềm/trợ lý AI may đo hoặc báo giá, hướng họ nhắn Zalo 0918 499 779. Câu hỏi ngoài phạm vi thì trả lời ngắn gọn rồi gợi ý quay lại chủ đề dự án/AI.';

  var modelCache = null;
  function pickModel(key) {
    var saved = localStorage.getItem(LS_MODEL);
    if (saved) return Promise.resolve(saved);
    if (modelCache) return modelCache;
    modelCache = fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { headers: { 'x-goog-api-key': key } })
      .then(function (r) { if (!r.ok) throw new Error(r.status === 400 || r.status === 403 ? 'API key không hợp lệ hoặc chưa được cấp quyền.' : 'Không lấy được danh sách mô hình (HTTP ' + r.status + ').'); return r.json(); })
      .then(function (d) {
        var ok = (d.models || []).filter(function (m) {
          return /generateContent/.test((m.supportedGenerationMethods || []).join(',')) && /gemini/i.test(m.name) && !/image|tts|live|embed|audio|robotics|computer|vision|exp|thinking|learnlm|gemma/i.test(m.name) && /flash/i.test(m.name);
        }).map(function (m) { return m.name.replace('models/', ''); });
        var score = function (n) { var v = n.match(/(\d+)(?:\.(\d+))?/); return v ? (+v[1]) * 100 + (+(v[2] || 0)) * 10 - (/lite/.test(n) ? 3 : 0) - (/preview/.test(n) ? 1 : 0) : 0; };
        ok.sort(function (a, b) { return score(b) - score(a); });
        if (!ok.length) throw new Error('Key này chưa có mô hình Gemini văn bản khả dụng.');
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
        if (r.status === 429) throw new Error('Đã hết hạn mức miễn phí của key — thử lại sau ít phút.');
        if (r.status === 400 || r.status === 403) { localStorage.removeItem(LS_MODEL); throw new Error('API key không hợp lệ hoặc bị từ chối.'); }
        if (!r.ok) throw new Error('Gemini trả lỗi HTTP ' + r.status);
        return r.json();
      }).then(function (d) {
        var t = ((((d.candidates || [])[0] || {}).content || {}).parts || []).map(function (p) { return p.text || ''; }).join('').trim();
        if (!t) throw new Error('Gemini không trả nội dung — hãy diễn đạt lại.');
        return t;
      });
    });
  }

  function mount(root) {
    var msgs = root.querySelector('.msgs'), form = root.querySelector('.ask'), input = form.querySelector('input'), mode = root.querySelector('[data-mode]');
    var keyIn = root.querySelector('[data-key]'), keySave = root.querySelector('[data-keysave]'), keyClear = root.querySelector('[data-keyclear]');
    var hist = [], busy = false;
    function badge() { var on = !!localStorage.getItem(LS_KEY); if (mode) { mode.textContent = on ? 'Gemini trực tiếp' : 'Trả lời có sẵn'; mode.className = 'badge' + (on ? ' live' : ''); } }
    function add(r, t) {
      var d = document.createElement('div'); d.className = 'msg ' + r; d.innerHTML = r === 'u' ? esc(t) : fmt(t); msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
    }
    function ask(q) {
      q = (q || '').trim(); if (!q || busy) return;
      busy = true; add('u', q); hist.push({ r: 'u', t: q });
      var key = localStorage.getItem(LS_KEY), th = add('a', '…');
      var p = key ? gemini(hist, key) : new Promise(function (res) { setTimeout(function () { res(local(q)); }, 350); });
      p.then(function (t) { th.innerHTML = fmt(t); hist.push({ r: 'a', t: t }); })
        .catch(function (e) { th.className = 'msg sys'; th.textContent = 'Lưu ý: ' + e.message + ' — đang dùng trả lời có sẵn.'; var t = local(q); add('a', t); hist.push({ r: 'a', t: t }); })
        .then(function () { busy = false; msgs.scrollTop = msgs.scrollHeight; });
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });
    root.querySelectorAll('[data-q]').forEach(function (b) { b.addEventListener('click', function () { ask(b.getAttribute('data-q')); }); });
    if (keySave) keySave.addEventListener('click', function () { var v = keyIn.value.trim(); if (!v) return; localStorage.setItem(LS_KEY, v); localStorage.removeItem(LS_MODEL); keyIn.value = ''; badge(); add('sys', 'Đã lưu key trong trình duyệt của bạn. Từ giờ trợ lý trả lời bằng Gemini.'); });
    if (keyClear) keyClear.addEventListener('click', function () { localStorage.removeItem(LS_KEY); localStorage.removeItem(LS_MODEL); badge(); add('sys', 'Đã xóa key khỏi trình duyệt.'); });
    add('a', 'Xin chào! Mình là trợ lý AI của Nguyễn Thanh. Bạn muốn tìm hiểu dự án, công cụ AI, hay nhờ làm phần mềm may đo?');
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
