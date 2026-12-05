// AI Tech Hub (vi / en / zh): bảng xếp hạng công cụ (data/ai-tools.json) + luồng GitHub Trending & tin AI tự cập nhật theo ngày.
// Nguồn trực tiếp: GitHub Search API + Hacker News (Algolia) gọi từ trình duyệt; có bản chụp data/feed.json làm dự phòng.
(function () {
  'use strict';
  var BASE = (document.currentScript && document.currentScript.src.replace(/js\/hub\.js.*$/, '')) || 'assets/site/';
  var I = window.NT_I18N || {}; var LANG = I.lang || 'vi';
  var L = I.h || {};
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  // Cắt mô tả ở ranh giới từ + dấu … để không cắt giữa chữ
  var trunc = function (s, n) { s = String(s == null ? '' : s); if (s.length <= n) return s; var c = s.slice(0, n), i = c.lastIndexOf(' '); if (i > n * 0.5) c = c.slice(0, i); return c.replace(/\s+$/, '') + '…'; };
  var $ = function (s) { return document.querySelector(s); };
  var TTL = 30 * 60 * 1000, LS = 'nt_feed_v2';

  function ago(ts) {
    var m = Math.max(0, Math.round((Date.now() - ts) / 60000));
    if (m < 1) return L.now; if (m < 60) return m + L.min;
    var h = Math.round(m / 60); if (h < 24) return h + L.hr;
    return Math.round(h / 24) + L.day;
  }
  function stars(n) { var f = Math.round(n), s = ''; for (var i = 0; i < 5; i++) s += i < f ? '★' : '☆'; return s; }
  var tool = function (t) { return (I.tools && I.tools[t.name]) || (LANG !== 'vi' && t[LANG]) || t; };

  /* ---------- công cụ AI ---------- */
  function toolCard(t) {
    var d = tool(t);
    return '<article class="tool glass"><h4><a href="' + esc(t.url) + '" target="_blank" rel="noopener">' + esc(t.name) + '</a><span class="stars" title="' + L.score + t.score + '/5">' + stars(t.score) + ' ' + t.score.toFixed(1) + '</span></h4>' +
      '<p>' + esc(d.use) + '</p><p class="pc"><b>+ ' + esc(d.pro) + '</b><br><i>– ' + esc(d.con) + '</i></p></article>';
  }
  fetch(BASE + 'data/ai-tools.json').then(function (r) { return r.json(); }).then(function (d) {
    var top = $('#tools-top');
    if (top) {
      var list = d.tools.filter(function (t) { return t.top; }).sort(function (a, b) { return a.top - b.top; }).slice(0, 5);
      top.innerHTML = list.map(function (t, i) {
        var u = tool(t).use;
        return '<li><span class="n">' + (i + 1) + '</span><div style="flex:1"><b><a href="' + esc(t.url) + '" target="_blank" rel="noopener">' + esc(t.name) + '</a></b><small>' + esc(u) + '</small></div><span class="stars">' + stars(t.score) + '</span></li>';
      }).join('');
    }
    var full = $('#tools-full'), fl = $('#tool-filters');
    if (full && fl) {
      var cur = 'all';
      var draw = function () {
        var items = d.tools.filter(function (t) { return cur === 'all' || t.cat === cur; }).sort(function (a, b) { return b.score - a.score; });
        full.innerHTML = items.map(toolCard).join('');
        fl.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.c === cur); });
      };
      fl.innerHTML = d.cats.map(function (c) { return '<button type="button" data-c="' + c.id + '">' + esc((I.cats && I.cats[c.id]) || c.label) + '</button>'; }).join('');
      fl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cur = b.dataset.c; draw(); } });
      var n = $('#tools-note'); if (n) n.textContent = (I.note || d.note) + L.upd + d.updated + (L.updEnd || ')');
      draw();
    }
  }).catch(function () {
    ['#tools-top', '#tools-full'].forEach(function (s) { var e = $(s); if (e) e.innerHTML = '<li class="stamp">' + L.fail + '</li>'; });
  });

  /* ---------- Tin tức AI mới nhất (Việt Nam + Quốc tế từ Worker RSS) ---------- */
  var latestEl = $('#ai-news-latest'), homeNewsEl = $('#home-news-feed');
  if (latestEl || homeNewsEl) {
    var AI_API = ((window.SITE && (window.SITE.aiApi || window.SITE.analytics)) || '').replace(/\/+$/, '');
    var NEWS_LS = 'nt_ai_news_v1', NEWS_TTL = 15 * 60 * 1000;
    var newsRegion = 'all', newsItems = [];
    var newsFilters = $('#ai-news-filters'), newsStamp = $('#ai-news-stamp'), newsRefresh = $('#ai-news-refresh');
    var askBtnLabel = LANG === 'vi' ? 'Hỏi AI tóm tắt' : (LANG === 'zh' ? '让 AI 总结' : 'Ask AI to summarize');
    var readLabel = LANG === 'vi' ? 'Đọc bài gốc' : (LANG === 'zh' ? '阅读原文' : 'Read article');
    var listenLabel = LANG === 'vi' ? 'Nghe tin' : (LANG === 'zh' ? '朗读' : 'Listen');
    var playingLabel = LANG === 'vi' ? 'Đang đọc' : (LANG === 'zh' ? '播报中' : 'Playing');

    /* --- Trình đọc tin tức bằng giọng AI (Cloudflare Worker TTS + dự phòng Web Speech) --- */
    var playerEl = $('#ai-news-player'), npMeta = $('#np-meta'), npTitle = $('#np-title');
    var npPrev = $('#np-prev'), npToggle = $('#np-toggle'), npNext = $('#np-next'), npStop = $('#np-stop'), npRate = $('#np-rate');
    var playAllBtn = $('#ai-news-play-all');
    var audio = new Audio();
    var tts = { list: [], idx: -1, chunks: [], cIdx: 0, paused: false, active: false, autoNext: false, rate: 1, token: 0 };

    function splitChunks(text) {
      var clean = String(text || '').replace(/\s+/g, ' ').trim();
      if (!clean) return [];
      var sents = clean.split(/(?<=[.!?…;:\n])\s+/);
      var out = [], cur = '';
      for (var i = 0; i < sents.length; i++) {
        var s = sents[i];
        if ((cur + ' ' + s).trim().length <= 170) {
          cur = (cur ? cur + ' ' : '') + s;
        } else {
          if (cur) out.push(cur);
          if (s.length <= 170) cur = s;
          else {
            var words = s.split(' '), part = '';
            for (var w = 0; w < words.length; w++) {
              if ((part + ' ' + words[w]).trim().length <= 170) part = (part ? part + ' ' : '') + words[w];
              else { if (part) out.push(part); part = words[w]; }
            }
            cur = part;
          }
        }
      }
      if (cur) out.push(cur);
      return out;
    }

    function updatePlayingUI() {
      if (playerEl) {
        playerEl.hidden = !tts.active;
        playerEl.classList.toggle('paused', tts.paused);
      }
      if (npToggle) npToggle.textContent = tts.paused ? '▶' : '⏸';
      if (latestEl) {
        latestEl.querySelectorAll('.news-card').forEach(function (card, i) {
          var isCur = tts.active && tts.list === currentVisibleNews && i === tts.idx;
          card.classList.toggle('playing', isCur);
          var btn = card.querySelector('[data-speak]');
          if (btn) btn.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg> ' + (isCur ? playingLabel : listenLabel);
        });
      }
    }

    function stopSpeech() {
      tts.token++;
      tts.active = false;
      tts.paused = false;
      tts.idx = -1;
      try { audio.pause(); audio.removeAttribute('src'); } catch (e) {}
      try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
      updatePlayingUI();
    }

    function fallbackWebSpeech(text, langCode, myToken, onDone) {
      if (!window.speechSynthesis) return onDone();
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = langCode === 'vi' ? 'vi-VN' : 'en-US';
        u.rate = tts.rate;
        u.onend = function () { if (tts.token === myToken) onDone(); };
        u.onerror = function () { if (tts.token === myToken) onDone(); };
        window.speechSynthesis.speak(u);
      } catch (e) { onDone(); }
    }

    function playNextChunk(myToken) {
      if (tts.token !== myToken || !tts.active) return;
      if (tts.cIdx >= tts.chunks.length) {
        if (tts.autoNext && tts.idx + 1 < tts.list.length) {
          playArticle(tts.list, tts.idx + 1, true);
        } else {
          stopSpeech();
        }
        return;
      }
      var item = tts.list[tts.idx];
      var langCode = item && item.region === 'vi' ? 'vi' : 'en';
      var chunk = tts.chunks[tts.cIdx++];
      if (!AI_API) {
        return fallbackWebSpeech(chunk, langCode, myToken, function () { playNextChunk(myToken); });
      }
      audio.src = AI_API + '/api/tts?lang=' + encodeURIComponent(langCode) + '&text=' + encodeURIComponent(chunk);
      audio.playbackRate = tts.rate;
      audio.onended = function () { if (tts.token === myToken) playNextChunk(myToken); };
      audio.onerror = function () {
        if (tts.token !== myToken) return;
        fallbackWebSpeech(chunk, langCode, myToken, function () { playNextChunk(myToken); });
      };
      var p = audio.play();
      if (p && p.catch) p.catch(function () {
        if (tts.token === myToken) fallbackWebSpeech(chunk, langCode, myToken, function () { playNextChunk(myToken); });
      });
    }

    function playArticle(list, index, autoNext) {
      if (!list || !list.length || index < 0 || index >= list.length) { stopSpeech(); return; }
      stopSpeech();
      var myToken = ++tts.token;
      var item = list[index];
      tts.list = list;
      tts.idx = index;
      tts.active = true;
      tts.paused = false;
      tts.autoNext = !!autoNext;
      var prefix = autoNext
        ? (item.region === 'vi' ? ('Tin số ' + (index + 1) + '. ') : ('News item ' + (index + 1) + '. '))
        : '';
      var fullText = prefix + item.title + (item.summary ? '. ' + item.summary : '');
      tts.chunks = splitChunks(fullText);
      tts.cIdx = 0;
      if (npMeta) npMeta.textContent = (LANG === 'vi' ? 'Đang đọc tin ' : 'Reading ') + (index + 1) + ' / ' + list.length + ' · ' + (item.source || '');
      if (npTitle) npTitle.textContent = item.title;
      updatePlayingUI();
      playNextChunk(myToken);
    }

    if (npToggle) npToggle.addEventListener('click', function () {
      if (!tts.active) return;
      tts.paused = !tts.paused;
      if (tts.paused) {
        try { audio.pause(); } catch (e) {}
        try { if (window.speechSynthesis) window.speechSynthesis.pause(); } catch (e) {}
      } else {
        try { audio.play(); } catch (e) {}
        try { if (window.speechSynthesis) window.speechSynthesis.resume(); } catch (e) {}
      }
      updatePlayingUI();
    });
    if (npPrev) npPrev.addEventListener('click', function () { if (tts.idx > 0) playArticle(tts.list, tts.idx - 1, tts.autoNext); });
    if (npNext) npNext.addEventListener('click', function () { if (tts.idx + 1 < tts.list.length) playArticle(tts.list, tts.idx + 1, tts.autoNext); });
    if (npStop) npStop.addEventListener('click', stopSpeech);
    if (npRate) npRate.addEventListener('change', function () {
      tts.rate = parseFloat(npRate.value) || 1;
      try { audio.playbackRate = tts.rate; } catch (e) {}
    });

    var currentVisibleNews = [];
    if (playAllBtn) playAllBtn.addEventListener('click', function () {
      if (!currentVisibleNews.length) return;
      playArticle(currentVisibleNews, 0, true);
    });

    function renderHomeNews(at) {
      if (!homeNewsEl) return;
      var max = +(homeNewsEl.dataset.max || 5);
      // Ưu tiên tin tiếng Việt trên trang chủ tiếng Việt
      var sorted = newsItems.slice().sort(function (a, b) {
        if (LANG === 'vi' && a.region !== b.region) return a.region === 'vi' ? -1 : 1;
        return (b.ts || 0) - (a.ts || 0);
      });
      homeNewsEl.innerHTML = sorted.slice(0, max).map(function (n) {
        return '<li class="feed-card"><a class="feed-title" href="' + esc(n.url) + '" target="_blank" rel="noopener">' + esc(n.title) + '</a>' +
          '<div class="feed-meta"><span class="feed-pill">' + esc(n.source || 'AI News') + '</span><span>' + (n.ts ? ago(n.ts) : '') + '</span></div></li>';
      }).join('') || '<li class="stamp">' + (L.none || 'Chưa có tin mới.') + '</li>';
      if (at) document.querySelectorAll('[data-feed-stamp]').forEach(function (e) { e.innerHTML = '<span class="stamp">' + (L.live || 'Cập nhật ') + ago(at) + '</span>'; });
    }

    function renderLatestNews(at) {
      renderHomeNews(at);
      if (!latestEl) return;
      if (newsStamp && at) newsStamp.textContent = (L.live || 'Cập nhật ') + ago(at);
      var list = newsItems.filter(function (x) { return newsRegion === 'all' || x.region === newsRegion; }).slice(0, 12);
      currentVisibleNews = list;
      if (!list.length) {
        latestEl.innerHTML = '<p class="stamp">' + (L.none || 'Chưa có tin mới.') + '</p>';
        return;
      }
      latestEl.innerHTML = list.map(function (n, idx) {
        var rBadge = n.region === 'vi' ? 'VN' : 'Global';
        return '<article class="news-card glass">' +
          '<div class="news-meta"><span class="news-src">' + esc(n.source || rBadge) + '</span><span>' + (n.ts ? ago(n.ts) : '') + '</span></div>' +
          '<h4><a href="' + esc(n.url) + '" target="_blank" rel="noopener">' + esc(n.title) + '</a></h4>' +
          (n.summary ? '<p>' + esc(trunc(n.summary, 140)) + '</p>' : '') +
          '<div class="news-foot">' +
          '<button type="button" class="btn sm news-speak" data-speak="' + idx + '"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg> ' + listenLabel + '</button>' +
          '<button type="button" class="btn sm news-ask" data-ni="' + idx + '">' + askBtnLabel + '</button>' +
          '<a class="news-read" href="' + esc(n.url) + '" target="_blank" rel="noopener">' + readLabel + '</a>' +
          '</div></article>';
      }).join('');
      latestEl.querySelectorAll('[data-speak]').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-speak');
          if (tts.active && tts.list === currentVisibleNews && tts.idx === i) stopSpeech();
          else playArticle(currentVisibleNews, i, false);
        });
      });
      latestEl.querySelectorAll('[data-ni]').forEach(function (b) {
        b.addEventListener('click', function () {
          var item = list[+b.getAttribute('data-ni')];
          if (!item || typeof window.NT_ASK_AI !== 'function') return;
          var q = LANG === 'vi'
            ? 'Hãy tóm tắt và phân tích ngắn gọn ý nghĩa của tin AI này: "' + item.title + '"' + (item.summary ? ' — ' + item.summary : '')
            : 'Please summarize and explain this AI news headline: "' + item.title + '"' + (item.summary ? ' — ' + item.summary : '');
          window.NT_ASK_AI(q);
        });
      });
      updatePlayingUI();
    }

    function loadLatestNews(force) {
      if (!AI_API) return;
      if (!force) {
        try {
          var c = JSON.parse(localStorage.getItem(NEWS_LS) || 'null');
          if (c && Array.isArray(c.items) && Date.now() - c.at < NEWS_TTL) {
            newsItems = c.items; renderLatestNews(c.at); return;
          }
        } catch (e) {}
      }
      if (latestEl) latestEl.innerHTML = '<div class="skel"></div><div class="skel"></div><div class="skel"></div>';
      if (homeNewsEl) homeNewsEl.innerHTML = '<li class="skel" style="margin-bottom:10px"></li><li class="skel" style="margin-bottom:10px"></li><li class="skel"></li>';
      var fetchNewsOnce = function () {
        return fetch(AI_API + '/api/news/ai')
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
      };
      fetchNewsOnce()
        .catch(function () {
          return new Promise(function (res) { setTimeout(res, 800); }).then(fetchNewsOnce);
        })
        .then(function (d) {
          if (d && d.ok && Array.isArray(d.items)) {
            newsItems = d.items;
            try { localStorage.setItem(NEWS_LS, JSON.stringify({ at: d.at || Date.now(), items: newsItems })); } catch (e) {}
            renderLatestNews(d.at || Date.now());
          }
        })
        .catch(function () {
          if (latestEl) latestEl.innerHTML = '<p class="stamp">' + (L.fail || 'Không tải được tin tức — thử tải lại.') + '</p>';
          if (homeNewsEl) homeNewsEl.innerHTML = '<li class="stamp">' + (L.fail || 'Không tải được tin tức.') + '</li>';
        });
    }

    if (newsFilters) {
      newsFilters.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-nr]');
        if (!b) return;
        newsRegion = b.getAttribute('data-nr');
        newsFilters.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
        renderLatestNews();
      });
    }
    if (newsRefresh) newsRefresh.addEventListener('click', function () { loadLatestNews(true); });
    loadLatestNews(false);
  }

  /* ---------- luồng GitHub + tin AI ---------- */
  var ghEl = $('#gh-feed'), nwEl = $('#news-feed');
  if (!ghEl && !nwEl) return;
  var ghMax = +((ghEl && ghEl.dataset.max) || 5), nwMax = +((nwEl && nwEl.dataset.max) || 5);
  function skel(el, n) { if (el) el.innerHTML = new Array(n + 1).join('<li class="skel" style="margin-bottom:10px"></li>'); }
  skel(ghEl, ghMax); skel(nwEl, nwMax);

  function render(data, live) {
    var at = data.at || Date.now();
    var stamp = '<span class="stamp">' + (live ? L.live : L.snap) + ago(at) + '</span>';
    document.querySelectorAll('[data-feed-stamp]').forEach(function (e) { e.innerHTML = stamp; });
    var explainLbl = LANG === 'vi' ? 'AI giải thích' : (LANG === 'zh' ? 'AI 解释' : 'AI explain');
    var sumLbl = LANG === 'vi' ? 'AI dịch & tóm tắt' : (LANG === 'zh' ? 'AI 翻译总结' : 'AI summarize');
    var starUnit = LANG === 'vi' ? ' sao' : '';
    var voteUnit = LANG === 'vi' ? ' bình chọn' : ' pts';
    var openRepoLbl = LANG === 'vi' ? 'Xem GitHub' : 'GitHub';
    var openArtLbl = LANG === 'vi' ? 'Đọc bài' : 'Read';

    if (ghEl) {
      var ghList = (data.gh || []).slice(0, ghMax);
      ghEl.innerHTML = ghList.map(function (r, idx) {
        var parts = String(r.name || '').split('/');
        var owner = parts.length > 1 ? parts[0] : '';
        var repo = parts.length > 1 ? parts[1] : r.name;
        return '<li class="feed-card">' +
          '<div class="feed-head"><a class="feed-title" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(repo) + '</a>' +
          (owner ? '<span class="feed-owner">by ' + esc(owner) + '</span>' : '') + '</div>' +
          (r.desc ? '<p class="feed-desc">' + esc(trunc(r.desc, 145)) + '</p>' : '') +
          '<div class="feed-meta">' +
            '<span class="feed-pill star">★ ' + (r.stars || 0).toLocaleString(L.loc) + starUnit + '</span>' +
            (r.lang ? '<span class="feed-pill">' + esc(r.lang) + '</span>' : '') +
            '<span>' + L.made + esc((r.created || '').slice(0, 10)) + '</span>' +
          '</div>' +
          '<div class="feed-act"><a class="btn sm" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + openRepoLbl + '</a>' +
          '<button type="button" class="btn sm news-ask" data-gh-ai="' + idx + '">' + explainLbl + '</button></div>' +
        '</li>';
      }).join('') || '<li class="stamp">' + L.none + '</li>';

      ghEl.querySelectorAll('[data-gh-ai]').forEach(function (b) {
        b.addEventListener('click', function () {
          var r = ghList[+b.getAttribute('data-gh-ai')];
          if (!r || typeof window.NT_ASK_AI !== 'function') return;
          var q = LANG === 'vi'
            ? 'Hãy giải thích thật dễ hiểu bằng tiếng Việt dự án GitHub "' + r.name + '" (' + (r.desc || 'dự án AI mã nguồn mở') + ') dùng để làm gì, phù hợp với ai và có điểm gì nổi bật?'
            : 'Explain in plain terms what the GitHub repository "' + r.name + '" (' + (r.desc || '') + ') does and why it is useful.';
          window.NT_ASK_AI(q);
        });
      });
    }

    if (nwEl) {
      var nwList = (data.news || []).slice(0, nwMax);
      nwEl.innerHTML = nwList.map(function (n, idx) {
        return '<li class="feed-card">' +
          '<a class="feed-title" href="' + esc(n.url) + '" target="_blank" rel="noopener">' + esc(n.title) + '</a>' +
          '<div class="feed-meta">' +
            '<span class="feed-pill">▲ ' + (n.points || 0) + voteUnit + '</span>' +
            (n.host ? '<span class="feed-pill">' + esc(n.host) + '</span>' : '') +
            '<span>' + (n.ts ? ago(n.ts) : '') + '</span>' +
          '</div>' +
          '<div class="feed-act"><a class="btn sm" href="' + esc(n.url) + '" target="_blank" rel="noopener">' + openArtLbl + '</a>' +
          '<button type="button" class="btn sm news-ask" data-hn-ai="' + idx + '">' + sumLbl + '</button></div>' +
        '</li>';
      }).join('') || '<li class="stamp">' + L.none + '</li>';

      nwEl.querySelectorAll('[data-hn-ai]').forEach(function (b) {
        b.addEventListener('click', function () {
          var n = nwList[+b.getAttribute('data-hn-ai')];
          if (!n || typeof window.NT_ASK_AI !== 'function') return;
          var q = LANG === 'vi'
            ? 'Hãy dịch tiêu đề sang tiếng Việt và giải thích ngắn gọn chủ đề công nghệ AI này đang nói về điều gì: "' + n.title + '" (nguồn: ' + (n.host || 'Hacker News') + ')'
            : 'Summarize and explain the key idea behind this AI tech topic: "' + n.title + '" (' + (n.host || '') + ')';
          window.NT_ASK_AI(q);
        });
      });
    }
  }

  function live() {
    var d7 = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10), t3 = Math.floor(Date.now() / 1000) - 7 * 86400;
    var gh = fetch('https://api.github.com/search/repositories?q=' + encodeURIComponent('topic:llm created:>' + d7) + '&sort=stars&order=desc&per_page=8', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { return (j.items || []).map(function (i) { return { name: i.full_name, url: i.html_url, desc: i.description, stars: i.stargazers_count, lang: i.language, created: i.created_at }; }); });
    var nw = fetch('https://hn.algolia.com/api/v1/search?tags=story&query=' + encodeURIComponent('AI') + '&numericFilters=' + encodeURIComponent('created_at_i>' + t3 + ',points>60') + '&hitsPerPage=8')
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { return (j.hits || []).filter(function (h) { return h.url; }).map(function (h) { var host = ''; try { host = new URL(h.url).hostname.replace(/^www\./, ''); } catch (e) { } return { title: h.title, url: h.url, points: h.points, host: host, ts: h.created_at_i * 1000 }; }); });
    return Promise.allSettled([gh, nw]).then(function (res) {
      var out = { at: Date.now(), gh: res[0].status === 'fulfilled' ? res[0].value : null, news: res[1].status === 'fulfilled' ? res[1].value : null };
      if (!out.gh && !out.news) throw new Error('offline');
      return out;
    });
  }

  var cached = null; try { cached = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) { }
  if (cached && Date.now() - cached.at < TTL) { render(cached, true); return; }
  fetch(BASE + 'data/feed.json').then(function (r) { return r.json(); }).then(function (snap) {
    snap.at = new Date(snap.generated).getTime(); render(cached || snap, false); return snap;
  }).catch(function () { return null; }).then(function (snap) {
    live().then(function (d) {
      d.gh = d.gh || (snap && snap.gh) || []; d.news = d.news || (snap && snap.news) || [];
      try { localStorage.setItem(LS, JSON.stringify(d)); } catch (e) { }
      render(d, true);
    }).catch(function () { /* giữ bản chụp */ });
  });
})();
