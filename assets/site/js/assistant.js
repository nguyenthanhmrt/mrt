// Trợ lý AI Đa Model của Nguyễn Thanh (đa ngôn ngữ) + Đính kèm & phân tích tệp (Ảnh, PDF, DOCX, CSV, JSON, Code, TXT):
// 1. Ưu tiên gọi các model AI được Admin bật trên server (Cloudflare Workers AI miễn phí, OpenCode Zen, Gemini, GPT, Claude, DeepSeek, Groq, OpenRouter, Grok...) — khách không cần API key.
// 2. Hỗ trợ đính kèm file, kéo-thả file, dán ảnh Ctrl+V trực tiếp vào khung chat để AI phân tích như ChatGPT/Gemini.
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
    var blocks = [];
    var out = String(s || '').replace(/```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g, function (_, lang, code) {
      var idx = blocks.length;
      blocks.push('<pre class="ai-pre"><code>' + esc(code.trim()) + '</code></pre>');
      return '@@CODEBLOCK_' + idx + '@@';
    });
    out = esc(out)
      .replace(/`([^`\n]+)`/g, '<code class="ai-code">$1</code>')
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/^### (.+)$/gm, '<b class="ai-h">$1</b>')
      .replace(/^## (.+)$/gm, '<b class="ai-h">$1</b>')
      .replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)，。）])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/(^|[^\w\/.\-"=])(\/(?:en\/|zh\/)?[a-z0-9\-]+\.html(?:#[\w-]+)?|\/mrt-soft-hub\/)/g, function (m, p, u) {
        var href = /mrt-soft-hub/.test(u) ? HOME + 'mrt-soft-hub/?lang=' + LANG : u.replace(/^\/(en\/|zh\/)?/, '');
        return p + '<a href="' + href + '">' + u + '</a>';
      });
    out = out.replace(/@@CODEBLOCK_(\d+)@@/g, function (_, i) { return blocks[+i] || ''; });
    return out;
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

  /* ---------- Xử lý tệp đính kèm (Ảnh, PDF, DOCX, Text/Code/CSV/JSON) ---------- */
  var MAX_FILES = 3;
  var MAX_TEXT_CHARS = 24000;
  var ACCEPT = 'image/*,.pdf,.docx,.txt,.md,.csv,.json,.xml,.html,.htm,.css,.js,.ts,.tsx,.jsx,.py,.java,.cs,.cpp,.c,.h,.sql,.yaml,.yml,.log,.ini,.sh,.bat';

  function fmtSize(n) {
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Không đọc được ảnh.')); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error('Định dạng ảnh không hợp lệ.')); };
        img.onload = function () {
          var maxDim = 1280;
          var w = img.width, h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) { h = Math.round(h * maxDim / w); w = maxDim; }
            else { w = Math.round(w * maxDim / h); h = maxDim; }
          }
          var c = document.createElement('canvas');
          c.width = w; c.height = h;
          c.getContext('2d').drawImage(img, 0, 0, w, h);
          var dataUrl = c.toDataURL('image/jpeg', 0.82);
          var b64 = dataUrl.split(',')[1] || '';
          resolve({ kind: 'image', name: file.name || 'image.jpg', mime: 'image/jpeg', data: b64, preview: dataUrl, size: file.size || Math.round(b64.length * 0.75) });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Giải nén word/document.xml trực tiếp trong trình duyệt (không cần thư viện ngoài)
  function extractDocxText(file) {
    return file.arrayBuffer().then(function (buf) {
      var u8 = new Uint8Array(buf);
      var dv = new DataView(buf);
      // Tìm End of Central Directory (0x06054b50)
      var eocd = -1;
      for (var i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) {
        if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
      }
      if (eocd < 0) throw new Error('Tệp DOCX không hợp lệ.');
      var cdOffset = dv.getUint32(eocd + 16, true);
      var cdEntries = dv.getUint16(eocd + 10, true);
      var dec = new TextDecoder('utf-8');
      var pos = cdOffset;
      var target = null;
      for (var e = 0; e < cdEntries; e++) {
        if (dv.getUint32(pos, true) !== 0x02014b50) break;
        var method = dv.getUint16(pos + 10, true);
        var compSize = dv.getUint32(pos + 20, true);
        var nameLen = dv.getUint16(pos + 28, true);
        var extraLen = dv.getUint16(pos + 30, true);
        var commentLen = dv.getUint16(pos + 32, true);
        var localOff = dv.getUint32(pos + 42, true);
        var fname = dec.decode(u8.subarray(pos + 46, pos + 46 + nameLen));
        if (fname === 'word/document.xml') {
          target = { method: method, compSize: compSize, localOff: localOff };
          break;
        }
        pos += 46 + nameLen + extraLen + commentLen;
      }
      if (!target) throw new Error('Không tìm thấy nội dung trong tệp DOCX.');
      var lNameLen = dv.getUint16(target.localOff + 26, true);
      var lExtraLen = dv.getUint16(target.localOff + 28, true);
      var dataStart = target.localOff + 30 + lNameLen + lExtraLen;
      var slice = u8.subarray(dataStart, dataStart + target.compSize);
      var rawPromise;
      if (target.method === 0) {
        rawPromise = Promise.resolve(dec.decode(slice));
      } else if (target.method === 8 && typeof DecompressionStream !== 'undefined') {
        var ds = new DecompressionStream('deflate-raw');
        var w = ds.writable.getWriter();
        w.write(slice); w.close();
        rawPromise = new Response(ds.readable).text();
      } else {
        throw new Error('Trình duyệt không hỗ trợ giải nén DOCX.');
      }
      return rawPromise.then(function (xml) {
        var text = xml
          .replace(/<\/w:p>/g, '\n')
          .replace(/<w:tab\/>/g, '\t')
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
          .replace(/\n{3,}/g, '\n\n')
          .trim();
        return { kind: 'text', name: file.name, mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', text: text.slice(0, MAX_TEXT_CHARS), size: file.size };
      });
    });
  }

  // Nạp pdf.js lười (chỉ tải khi người dùng đính kèm PDF)
  var pdfJsPromise = null;
  function loadPdfJs() {
    if (pdfJsPromise) return pdfJsPromise;
    pdfJsPromise = new Promise(function (resolve, reject) {
      if (window.pdfjsLib) return resolve(window.pdfjsLib);
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
      s.onload = function () {
        if (!window.pdfjsLib) return reject(new Error('Không tải được trình đọc PDF.'));
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
        resolve(window.pdfjsLib);
      };
      s.onerror = function () { pdfJsPromise = null; reject(new Error('Không tải được trình đọc PDF.')); };
      document.head.appendChild(s);
    });
    return pdfJsPromise;
  }

  function extractPdfText(file) {
    return loadPdfJs().then(function (lib) {
      return file.arrayBuffer().then(function (buf) {
        return lib.getDocument({ data: buf }).promise.then(function (pdf) {
          var pages = Math.min(pdf.numPages, 25);
          var out = [];
          var chain = Promise.resolve();
          for (var p = 1; p <= pages; p++) {
            (function (pageNum) {
              chain = chain.then(function () {
                return pdf.getPage(pageNum).then(function (page) {
                  return page.getTextContent().then(function (tc) {
                    var line = tc.items.map(function (it) { return it.str || ''; }).join(' ').replace(/\s+/g, ' ').trim();
                    if (line) out.push('[Trang ' + pageNum + '] ' + line);
                  });
                });
              });
            })(p);
          }
          return chain.then(function () {
            var text = out.join('\n\n').trim();
            if (!text) throw new Error('Tệp PDF này chỉ chứa ảnh scan (không có văn bản) — hãy chụp ảnh trang cần hỏi rồi dán vào khung chat.');
            return { kind: 'text', name: file.name, mime: 'application/pdf', text: text.slice(0, MAX_TEXT_CHARS), size: file.size };
          });
        });
      });
    });
  }

  function readAttachment(file) {
    if (!file) return Promise.reject(new Error('Tệp trống.'));
    if (file.size > 12 * 1024 * 1024) return Promise.reject(new Error('Tệp "' + file.name + '" vượt quá 12 MB.'));
    var name = (file.name || '').toLowerCase();
    var type = (file.type || '').toLowerCase();
    if (type.indexOf('image/') === 0 || /\.(png|jpe?g|webp|gif|bmp)$/i.test(name)) {
      return compressImage(file);
    }
    if (type === 'application/pdf' || /\.pdf$/i.test(name)) {
      return extractPdfText(file);
    }
    if (/\.docx$/i.test(name)) {
      return extractDocxText(file);
    }
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Không đọc được tệp "' + file.name + '".')); };
      reader.onload = function () {
        var text = String(reader.result || '').trim();
        if (!text) return reject(new Error('Tệp "' + file.name + '" không có nội dung văn bản.'));
        resolve({ kind: 'text', name: file.name, mime: file.type || 'text/plain', text: text.slice(0, MAX_TEXT_CHARS), size: file.size });
      };
      reader.readAsText(file);
    });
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
    'Khi khách đính kèm tệp hoặc hình ảnh, hãy phân tích chi tiết và trả lời trực tiếp nội dung tệp như một trợ lý AI chuyên nghiệp. ' +
    'Nếu khách muốn thuê làm phần mềm/trợ lý AI theo yêu cầu hoặc báo giá, hướng họ nhắn Zalo 0918 499 779.';

  /* ---------- Chế độ Server Multi-Model (quản lý bởi Admin) ---------- */
  var serverState = { loaded: false, models: [], defaultModelId: null, allowModelSwitch: true, allowByok: true };
  var selectedModelId = '';
  try { selectedModelId = localStorage.getItem(LS_SERVER_MODEL) || ''; } catch (e) {}
  var listeners = [];

  function notifyAll() {
    listeners.forEach(function (fn) { try { fn(); } catch (e) {} });
  }

  function normalizeModels(list) {
    var seenId = {}, seenLabel = {};
    var fixes = {
      opencode: { name: 'OpenCode Zen', vi: 'Miễn phí · Code', en: 'Free · Code' },
      deepseek: { name: 'DeepSeek', vi: 'Miễn phí · Suy luận', en: 'Free · Reasoning' }
    };
    return (list || []).filter(function (m) {
      if (!m || !m.id) return false;
      var idKey = String(m.id).toLowerCase();
      if (seenId[idKey]) return false;
      var rawName = String(m.name || m.id).trim();
      var fix = fixes[rawName.toLowerCase()];
      if (fix) {
        m.name = fix.name;
        if (!m.badge) m.badge = LANG === 'vi' ? fix.vi : fix.en;
      }
      var sig = (String(m.name || '').trim().toLowerCase() + '|' + String(m.badge || '').trim().toLowerCase());
      if (seenLabel[sig]) return false;
      seenId[idKey] = 1;
      seenLabel[sig] = 1;
      return true;
    });
  }

  function fetchModelsOnce() {
    return fetch(AI_API + '/api/ai/models', { method: 'GET' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }

  function fetchServerModels() {
    if (!AI_API) return Promise.resolve(serverState);
    return fetchModelsOnce()
      .catch(function () {
        return new Promise(function (res) { setTimeout(res, 800); }).then(fetchModelsOnce);
      })
      .then(function (d) {
        if (d && d.ok && Array.isArray(d.models)) {
          var cleanModels = normalizeModels(d.models);
          serverState.loaded = true;
          serverState.models = cleanModels;
          serverState.defaultModelId = (d.defaultModelId && cleanModels.some(function (m) { return m.id === d.defaultModelId; }))
            ? d.defaultModelId
            : (cleanModels[0] ? cleanModels[0].id : null);
          serverState.allowModelSwitch = d.allowModelSwitch !== false;
          serverState.allowByok = d.allowByok !== false;
          var valid = selectedModelId === '__byok__'
            ? !!localStorage.getItem(LS_KEY)
            : cleanModels.some(function (m) { return m.id === selectedModelId; });
          if (!valid) selectedModelId = serverState.defaultModelId || '';
          notifyAll();
        }
        return serverState;
      })
      .catch(function () { return serverState; });
  }

  function compactHistory(hist) {
    return hist.slice(-12).map(function (m, idx, arr) {
      // Chỉ gửi payload ảnh base64 cho 2 tin gần nhất để tối ưu băng thông
      var keepFiles = idx >= arr.length - 2;
      var files = keepFiles && m.files ? m.files.map(function (f) {
        return f.kind === 'image'
          ? { kind: 'image', name: f.name, mime: f.mime, data: f.data }
          : { kind: 'text', name: f.name, mime: f.mime, text: f.text };
      }) : undefined;
      return files && files.length ? { r: m.r, t: m.t, files: files } : { r: m.r, t: m.t };
    });
  }

  function askServer(history, modelId) {
    return fetch(AI_API + '/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modelId: modelId || serverState.defaultModelId, history: compactHistory(history), lang: LANG, vid: getVid() }),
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
      var contents = compactHistory(history).map(function (m) {
        var parts = [];
        var text = m.t || '';
        (m.files || []).forEach(function (f) {
          if (f.kind === 'text') text += '\n\n--- Tệp đính kèm: ' + f.name + ' ---\n' + f.text;
          else if (f.kind === 'image') parts.push({ inlineData: { mimeType: f.mime, data: f.data } });
        });
        parts.unshift({ text: text.trim() || 'Hãy phân tích tệp đính kèm này.' });
        return { role: m.r === 'u' ? 'user' : 'model', parts: parts };
      });
      return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents: contents, generationConfig: { temperature: 0.6, maxOutputTokens: 1400 } }),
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
    var hist = [], busy = false, pendingFiles = [];

    // 1. Bộ chọn Model AI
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

    // 2. Nút đính kèm file + danh sách file xem trước
    var attBar = document.createElement('div');
    attBar.className = 'att-list';
    attBar.hidden = true;
    form.parentNode.insertBefore(attBar, form);

    var fileIn = document.createElement('input');
    fileIn.type = 'file';
    fileIn.multiple = true;
    fileIn.accept = ACCEPT;
    fileIn.hidden = true;
    form.appendChild(fileIn);

    var attachBtn = document.createElement('button');
    attachBtn.type = 'button';
    attachBtn.className = 'btn-att';
    attachBtn.title = LANG === 'vi' ? 'Đính kèm ảnh, PDF, DOCX, Code, TXT… (hoặc kéo-thả / dán ảnh Ctrl+V)' : 'Attach image, PDF, DOCX, Code, TXT… (or drag-drop / paste)';
    attachBtn.setAttribute('aria-label', attachBtn.title);
    attachBtn.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>';
    form.insertBefore(attachBtn, input);

    function renderAttachments() {
      attBar.hidden = !pendingFiles.length;
      attBar.innerHTML = pendingFiles.map(function (f, i) {
        var thumb = f.kind === 'image' && f.preview
          ? '<img class="att-thumb" src="' + f.preview + '" alt="">'
          : '<span class="att-ico"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg></span>';
        return '<div class="att-chip">' + thumb + '<span class="att-name" title="' + esc(f.name) + '">' + esc(f.name) + '</span><small>' + fmtSize(f.size || 0) + '</small><button type="button" class="att-x" data-rm="' + i + '" aria-label="Remove">×</button></div>';
      }).join('');
      attBar.querySelectorAll('[data-rm]').forEach(function (b) {
        b.addEventListener('click', function () {
          pendingFiles.splice(+b.getAttribute('data-rm'), 1);
          renderAttachments();
        });
      });
    }

    function handleFiles(fileList) {
      var arr = Array.prototype.slice.call(fileList || []);
      if (!arr.length) return;
      var slots = MAX_FILES - pendingFiles.length;
      if (slots <= 0) {
        add('sys', LANG === 'vi' ? 'Tối đa ' + MAX_FILES + ' tệp mỗi lần gửi.' : 'Maximum ' + MAX_FILES + ' files per message.');
        return;
      }
      arr.slice(0, slots).forEach(function (file) {
        var loading = add('sys', (LANG === 'vi' ? 'Đang đọc tệp: ' : 'Reading file: ') + file.name + '…');
        readAttachment(file)
          .then(function (att) {
            loading.remove();
            pendingFiles.push(att);
            renderAttachments();
            input.focus();
          })
          .catch(function (err) {
            loading.textContent = (T.note || '') + err.message;
          });
      });
    }

    attachBtn.addEventListener('click', function () { fileIn.value = ''; fileIn.click(); });
    fileIn.addEventListener('change', function () { handleFiles(fileIn.files); });

    // Kéo thả file vào khung chat
    var dragDepth = 0;
    root.addEventListener('dragenter', function (e) { e.preventDefault(); dragDepth++; root.classList.add('drag-over'); });
    root.addEventListener('dragover', function (e) { e.preventDefault(); });
    root.addEventListener('dragleave', function () { dragDepth = Math.max(0, dragDepth - 1); if (!dragDepth) root.classList.remove('drag-over'); });
    root.addEventListener('drop', function (e) {
      e.preventDefault(); dragDepth = 0; root.classList.remove('drag-over');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
    });

    // Dán ảnh chụp màn hình (Ctrl+V) trực tiếp vào ô chat
    input.addEventListener('paste', function (e) {
      var items = (e.clipboardData && e.clipboardData.items) || [];
      var files = [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].kind === 'file') {
          var f = items[i].getAsFile();
          if (f) files.push(f);
        }
      }
      if (files.length) { e.preventDefault(); handleFiles(files); }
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
        var opt = sel.options[sel.selectedIndex];
        sel.title = opt ? opt.text : '';
      }

      if (mode) {
        var active = getActiveServerModel();
        var liveShort = LANG === 'vi' ? 'Trực tiếp' : 'Live';
        if (active) {
          mode.textContent = showSelect ? liveShort : active.name;
          mode.className = 'badge live';
        } else if (hasByok) {
          mode.textContent = showSelect ? liveShort : (T.live || 'Gemini');
          mode.className = 'badge live';
        } else {
          mode.textContent = T.badge || 'Preset';
          mode.className = 'badge';
        }
      }
    }

    function add(r, t, tag, files) {
      var d = document.createElement('div');
      d.className = 'msg ' + r;
      var attHtml = '';
      if (files && files.length) {
        attHtml = '<div class="msg-files">' + files.map(function (f) {
          return f.kind === 'image' && f.preview
            ? '<img class="msg-img" src="' + f.preview + '" alt="' + esc(f.name) + '">'
            : '<span class="msg-file"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg> ' + esc(f.name) + '</span>';
        }).join('') + '</div>';
      }
      d.innerHTML = attHtml + (r === 'u' ? esc(t) : fmt(t)) + (tag ? '<span class="msg-tag">' + esc(tag) + '</span>' : '');
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
      return d;
    }

    function ask(q, intent) {
      q = (q || '').trim();
      var files = pendingFiles.slice();
      if ((!q && !files.length) || busy) return;
      if (!q && files.length) {
        q = LANG === 'vi' ? 'Hãy phân tích tệp đính kèm này.' : 'Please analyze the attached file(s).';
      }
      pendingFiles = [];
      renderAttachments();

      busy = true;
      add('u', q, '', files);
      hist.push({ r: 'u', t: q, files: files });
      var key = localStorage.getItem(LS_KEY);
      var activeModel = getActiveServerModel();
      var th = add('a', '…');
      var p;
      if (activeModel) {
        p = askServer(hist, activeModel.id);
      } else if (key) {
        p = gemini(hist, key);
      } else if (files.length) {
        p = Promise.reject(new Error(LANG === 'vi' ? 'Cần kết nối model AI để phân tích tệp đính kèm.' : 'An AI model is required to analyze attached files.'));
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
  window.NT_ASK_AI = function (prompt) {
    openDrawer();
    if (dChat && prompt) dChat.ask(prompt);
  };
  document.querySelectorAll('[data-open-chat]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); openDrawer(); }); });
  var x = drawer && drawer.querySelector('.x'); if (x) x.addEventListener('click', function () { drawer.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer) drawer.classList.remove('open'); });
  if (location.hash === '#chat') openDrawer();

  fetchServerModels();
})();
