// Trợ lý AI của Nguyễn Thanh (vi / en / zh): trả lời có sẵn (không cần khóa) + chế độ Gemini trực tiếp khi khách dán API key của họ.
// Khóa chỉ lưu trong trình duyệt của khách (localStorage), gửi thẳng tới Google, không qua máy chủ nào khác.
(function () {
  'use strict';
  var S = window.SITE || {};
  var LANG = (document.documentElement.lang || 'vi').slice(0, 2); if (LANG !== 'en' && LANG !== 'zh') LANG = 'vi';
  var LS_KEY = 'nt_gemini_key', LS_MODEL = 'nt_gemini_model';
  var ZALO = S.zalo || 'https://zalo.me/0918499779', PHONE = S.phone || '0918 499 779';
  var HOME = LANG === 'vi' ? '' : '../';          // tiền tố tới thư mục gốc
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fold = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
  function fmt(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)，。）])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/(^|[^\w\/.\-"=])(\/(?:en\/|zh\/)?[a-z0-9\-]+\.html(?:#[\w-]+)?|\/mrt-soft-hub\/)/g, function (m, p, u) { var href = /mrt-soft-hub/.test(u) ? HOME + 'mrt-soft-hub/' : u.replace(/^\/(en\/|zh\/)?/, ''); return p + '<a href="' + href + '">' + u + '</a>'; });
  }

  var TXT = {
    vi: {
      hello: 'Xin chào! Mình là trợ lý AI của Nguyễn Thanh. Bạn muốn tìm hiểu dự án, công cụ AI, hay nhờ làm phần mềm may đo?',
      badge: 'Trả lời có sẵn', live: 'Gemini trực tiếp',
      saved: 'Đã lưu key trong trình duyệt của bạn. Từ giờ trợ lý trả lời bằng Gemini.', removed: 'Đã xóa key khỏi trình duyệt.',
      note: 'Lưu ý: ', fallbackSuffix: ' — đang dùng trả lời có sẵn.',
      eAuth: 'API key không hợp lệ hoặc chưa được cấp quyền.', eList: 'Không lấy được danh sách mô hình (HTTP ', eNone: 'Key này chưa có mô hình Gemini văn bản khả dụng.',
      eQuota: 'Đã hết hạn mức miễn phí của key — thử lại sau ít phút.', eDenied: 'API key không hợp lệ hoặc bị từ chối.', eHttp: 'Gemini trả lỗi HTTP ', eEmpty: 'Gemini không trả nội dung — hãy diễn đạt lại.',
      fallback: 'Mình là trợ lý giới thiệu về Nguyễn Thanh và các dự án AI. Hãy thử hỏi: “Kiến trúc Multi-Agent hoạt động ra sao?”, “Gợi ý công cụ AI cho quy trình làm việc”, hoặc “Nhận phần mềm may đo thế nào?”.\nĐể hỏi tự do bằng Gemini, mở mục “Dùng Gemini trực tiếp” bên dưới và dán API key của bạn.',
    },
    en: {
      hello: "Hello! I'm Nguyễn Thanh's AI assistant. Would you like to learn about the projects, AI tools, or ask for custom software?",
      badge: 'Preset answers', live: 'Gemini live',
      saved: 'Key saved in your browser. The assistant now answers with Gemini.', removed: 'Key removed from your browser.',
      note: 'Note: ', fallbackSuffix: ' — using preset answers instead.',
      eAuth: 'The API key is invalid or not authorised.', eList: 'Could not fetch the model list (HTTP ', eNone: 'This key has no usable Gemini text model.',
      eQuota: "This key's free quota is used up — try again in a few minutes.", eDenied: 'The API key is invalid or was rejected.', eHttp: 'Gemini returned HTTP ', eEmpty: 'Gemini returned no content — please rephrase.',
      fallback: 'I introduce Nguyễn Thanh and his AI projects. Try asking: “How does the Multi-Agent architecture work?”, “Suggest AI tools for my workflow”, or “How does custom software work?”.\nTo ask freely with Gemini, open “Use Gemini directly” below and paste your API key.',
    },
    zh: {
      hello: '你好！我是 Nguyễn Thanh 的 AI 助手。想了解项目、AI 工具，还是咨询定制软件？',
      badge: '预设回答', live: 'Gemini 实时',
      saved: '密钥已保存在你的浏览器中。助手现在使用 Gemini 回答。', removed: '已从浏览器删除密钥。',
      note: '提示：', fallbackSuffix: '——已改用预设回答。',
      eAuth: 'API 密钥无效或未获授权。', eList: '无法获取模型列表（HTTP ', eNone: '此密钥没有可用的 Gemini 文本模型。',
      eQuota: '该密钥的免费额度已用完——请几分钟后再试。', eDenied: 'API 密钥无效或被拒绝。', eHttp: 'Gemini 返回 HTTP ', eEmpty: 'Gemini 没有返回内容——请换种方式提问。',
      fallback: '我负责介绍 Nguyễn Thanh 及其 AI 项目。可以试着问：“多智能体架构是如何运作的？”、“推荐优化工作流程的 AI 工具”或“如何承接定制软件？”。\n若想用 Gemini 自由提问，请展开下方“直接使用 Gemini”并粘贴你的 API 密钥。',
    },
  };
  var T = TXT[LANG];

  var KB = [
    { k: ['cong cu ai', 'toi uu quy trinh', 'goi y cong cu', 'tool ai', 'nen dung ai nao', 'ai tools', 'optimise', 'optimize', '工具'],
      a: {
        vi: 'Mình gợi ý theo từng khâu công việc:\n• **Viết & nghiên cứu:** một trợ lý hội thoại mạnh (ChatGPT/Claude/Gemini) + NotebookLM hoặc Perplexity để tra cứu có nguồn.\n• **Lập trình:** trợ lý code trong IDE (Cursor, Copilot, Antigravity) để viết nhanh và refactor.\n• **Hình ảnh & video:** Midjourney / Runway cho ý tưởng, rồi chỉnh sửa lại bằng công cụ quen thuộc.\n• **Tự động hóa:** n8n hoặc Make nối các bước lặp lại thành quy trình tự chạy.\nXem bảng lọc theo nhu cầu tại /ai-hub.html#ranking',
        en: 'Here is how I would pick by task:\n• **Writing & research:** a strong chat assistant (ChatGPT/Claude/Gemini) plus NotebookLM or Perplexity for sourced answers.\n• **Coding:** an in-IDE coding assistant (Cursor, Copilot, Antigravity) for fast drafting and refactoring.\n• **Images & video:** Midjourney / Runway for ideas, then polish with familiar tools.\n• **Automation:** n8n or Make to chain repetitive steps into a self-running workflow.\nSee the filterable ranking at /ai-hub.html#ranking',
        zh: '按工作环节推荐：\n• **写作与调研：**一个强大的对话助手（ChatGPT/Claude/Gemini），再配合 NotebookLM 或 Perplexity 做带来源的检索。\n• **编程：**IDE 内的编程助手（Cursor、Copilot、Antigravity），加快编写与重构。\n• **图像与视频：**用 Midjourney / Runway 出创意，再用熟悉的工具润色。\n• **自动化：**用 n8n 或 Make 把重复步骤串成自动运行的流程。\n按需求筛选的排行榜见 /ai-hub.html#ranking' } },
    { k: ['multi-agent', 'multi agent', 'da tac tu', 'kien truc', 'pipeline', 'hoat dong ra sao', '多智能体', '智能体', 'architecture'],
      a: {
        vi: 'Hệ thống Multi-Agent của mình mô phỏng một công ty phần mềm thu nhỏ trong văn phòng 3D:\n1. **Phân tích (BA)** đọc yêu cầu và chốt hướng lập trình.\n2. **Kiến trúc sư & UX/UI** dựng khung code và giao diện xem trước.\n3. **Tech Lead + Android/Windows/Backend** viết mã theo module.\n4. **QA** build & kiểm thử.\n5. **Cổng nghiệm thu:** bạn xem giao diện thật — đạt thì Leader tổng hợp vào Phòng Code, chưa đạt thì các agent sửa lại theo góp ý.\nXem chi tiết: /projects.html#multi-agent — dùng thử: /mrt-soft-hub/',
        en: 'My Multi-Agent system simulates a small software company inside a 3D office:\n1. **Analysis (BA)** reads the request and settles the programming direction.\n2. **Architect & UX/UI** build the code skeleton and a UI preview.\n3. **Tech Lead + Android/Windows/Backend** write the code module by module.\n4. **QA** builds and tests.\n5. **Approval gate:** you review the real UI — if it passes, the Leader consolidates it into the Code Room; if not, the agents revise from your feedback.\nDetails: /projects.html#multi-agent — try it: /mrt-soft-hub/',
        zh: '我的多智能体系统在 3D 办公室里模拟一家小型软件公司：\n1. **分析（BA）**阅读需求并确定开发方向。\n2. **架构师与 UX/UI**搭建代码骨架和界面预览。\n3. **技术负责人 + Android/Windows/后端**按模块编写代码。\n4. **QA** 构建并测试。\n5. **验收关卡：**你查看真实界面——通过则由 Leader 汇总进代码室，未通过则智能体根据你的意见修改。\n详情：/projects.html#multi-agent — 试用：/mrt-soft-hub/' } },
    { k: ['may do', 'nhan lam', 'thue', 'bao gia', 'chi phi', 'phat trien phan mem', 'lam phan mem', 'custom', 'quote', 'pricing', '定制', '承接', '报价', '价格'],
      a: {
        vi: 'Nguyễn Thanh nhận phát triển phần mềm / trợ lý AI / tự động hóa may đo:\n1. **Tiếp nhận** yêu cầu & mục tiêu.\n2. **Prototype giao diện** để bạn xem trước.\n3. **Build & kiểm thử** trên thiết bị thật.\n4. **Bàn giao & bảo hành.**\nNhắn Zalo để trao đổi và báo giá: ' + ZALO,
        en: 'Nguyễn Thanh builds custom software / AI assistants / automation:\n1. **Intake** of requirements and goals.\n2. **UI prototype** for you to review.\n3. **Build & test** on real devices.\n4. **Handover & warranty.**\nMessage on Zalo to discuss and get a quote: ' + ZALO,
        zh: 'Nguyễn Thanh 承接软件 / AI 助手 / 自动化定制：\n1. **需求对接**，明确目标。\n2. **界面原型**供你预览。\n3. **构建与测试**，在真机上验证。\n4. **交付与质保。**\n通过 Zalo 沟通并获取报价：' + ZALO } },
    { k: ['lien he', 'zalo', 'sdt', 'so dien thoai', 'email', 'contact', 'phone', '联系', '电话'],
      a: { vi: 'Cách nhanh nhất là nhắn Zalo ' + PHONE + ': ' + ZALO, en: 'The quickest way is Zalo ' + PHONE + ': ' + ZALO, zh: '最快的方式是通过 Zalo ' + PHONE + ' 联系：' + ZALO } },
    { k: ['giong noi', 'voice', 'tro ly ao', 'desktop', 'screen', 'assistant', '语音', '助手', '桌面'],
      a: {
        vi: 'Trợ lý AI Desktop (VoiceAI Assistant Ultra) điều khiển Windows bằng giọng nói tiếng Việt, nhìn màn hình (Screen-Vision) để tự thao tác, dùng Gemini và có giọng đọc CIT Voice chạy offline. Chi tiết: /projects.html#desktop-ai',
        en: 'The Desktop AI Assistant (VoiceAI Assistant Ultra) controls Windows by Vietnamese voice, looks at the screen (Screen-Vision) to act on its own, uses Gemini and has an offline CIT Voice reader. Details: /projects.html#desktop-ai',
        zh: '桌面 AI 助手（VoiceAI Assistant Ultra）可用越南语语音控制 Windows，通过 Screen-Vision 观察屏幕自行操作，使用 Gemini，并带有离线的 CIT Voice 朗读。详情：/projects.html#desktop-ai' } },
    { k: ['du an', 'san pham', 'projects', 'project', 'product', '项目', '产品'],
      a: {
        vi: 'Ba dự án mũi nhọn: **Multi-Agent AI Pipeline**, **Trợ lý AI Desktop (Screen-Vision & Giọng nói)** và **bộ tiện ích OriginOS + Pin Android–PC**. Xem tất cả tại /projects.html',
        en: 'Three flagship projects: **Multi-Agent AI Pipeline**, **Desktop AI Assistant (Screen-Vision & Voice)** and the **OriginOS + Android–PC battery utilities**. See all at /projects.html',
        zh: '三个核心项目：**Multi-Agent AI Pipeline**、**桌面 AI 助手（Screen-Vision 与语音）**，以及 **OriginOS + Android–PC 电池工具**。全部项目见 /projects.html' } },
  ];
  function local(q) {
    var f = fold(q);
    for (var i = 0; i < KB.length; i++) for (var j = 0; j < KB[i].k.length; j++) if (f.indexOf(KB[i].k[j]) >= 0) return KB[i].a[LANG];
    return T.fallback;
  }

  var SYSTEM = 'Bạn là trợ lý trên website nguyenthanhazt.tech của Nguyễn Thanh (MRT SYSTEM), người cung cấp giải pháp CNTT & AI tại TP.HCM. Trả lời ngắn gọn, thân thiện. ' +
    'Hãy trả lời bằng ' + { vi: 'tiếng Việt', en: 'English', zh: '简体中文 (Simplified Chinese)' }[LANG] + '. ' +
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
    function ask(q) {
      q = (q || '').trim(); if (!q || busy) return;
      busy = true; add('u', q); hist.push({ r: 'u', t: q });
      var key = localStorage.getItem(LS_KEY), th = add('a', '…');
      var p = key ? gemini(hist, key) : new Promise(function (res) { setTimeout(function () { res(local(q)); }, 350); });
      p.then(function (t) { th.innerHTML = fmt(t); hist.push({ r: 'a', t: t }); })
        .catch(function (e) { th.className = 'msg sys'; th.textContent = T.note + e.message + T.fallbackSuffix; var t = local(q); add('a', t); hist.push({ r: 'a', t: t }); })
        .then(function () { busy = false; msgs.scrollTop = msgs.scrollHeight; });
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });
    root.querySelectorAll('[data-q]').forEach(function (b) { b.addEventListener('click', function () { ask(b.getAttribute('data-q')); }); });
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
