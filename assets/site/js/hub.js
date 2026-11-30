// AI Tech Hub (vi / en / zh): bảng xếp hạng công cụ (data/ai-tools.json) + luồng GitHub Trending & tin AI tự cập nhật theo ngày.
// Nguồn trực tiếp: GitHub Search API + Hacker News (Algolia) gọi từ trình duyệt; có bản chụp data/feed.json làm dự phòng.
(function () {
  'use strict';
  var BASE = (document.currentScript && document.currentScript.src.replace(/js\/hub\.js.*$/, '')) || 'assets/site/';
  var LANG = (document.documentElement.lang || 'vi').slice(0, 2); if (LANG !== 'en' && LANG !== 'zh') LANG = 'vi';
  var L = {
    vi: { now: 'vừa xong', min: ' phút trước', hr: ' giờ trước', day: ' ngày trước', live: 'Trực tiếp · cập nhật ', snap: 'Bản chụp · cập nhật ', made: 'tạo ', none: 'Chưa có dữ liệu.', fail: 'Không tải được danh sách — thử tải lại trang.', score: 'Điểm tham khảo ', upd: ' (cập nhật ', loc: 'vi-VN' },
    en: { now: 'just now', min: ' min ago', hr: ' h ago', day: ' d ago', live: 'Live · updated ', snap: 'Snapshot · updated ', made: 'created ', none: 'No data yet.', fail: 'Could not load the list — please reload.', score: 'Reference score ', upd: ' (updated ', loc: 'en-US' },
    zh: { now: '刚刚', min: ' 分钟前', hr: ' 小时前', day: ' 天前', live: '实时 · 更新于 ', snap: '快照 · 更新于 ', made: '创建于 ', none: '暂无数据。', fail: '无法加载列表——请刷新页面。', score: '参考评分 ', upd: '（更新 ', loc: 'zh-CN' },
  }[LANG];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s) { return document.querySelector(s); };
  var TTL = 30 * 60 * 1000, LS = 'nt_feed_v2';

  function ago(ts) {
    var m = Math.max(0, Math.round((Date.now() - ts) / 60000));
    if (m < 1) return L.now; if (m < 60) return m + L.min;
    var h = Math.round(m / 60); if (h < 24) return h + L.hr;
    return Math.round(h / 24) + L.day;
  }
  function stars(n) { var f = Math.round(n), s = ''; for (var i = 0; i < 5; i++) s += i < f ? '★' : '☆'; return s; }
  var tx = function (t) { return (LANG !== 'vi' && t[LANG]) ? t[LANG] : t; };   // lấy bản dịch nếu có

  /* ---------- công cụ AI ---------- */
  function toolCard(t) {
    var d = LANG === 'vi' ? t : (t[LANG] || t);
    return '<article class="tool glass"><h4><a href="' + esc(t.url) + '" target="_blank" rel="noopener">' + esc(t.name) + '</a><span class="stars" title="' + L.score + t.score + '/5">' + stars(t.score) + ' ' + t.score.toFixed(1) + '</span></h4>' +
      '<p>' + esc(d.use) + '</p><p class="pc"><b>+ ' + esc(d.pro) + '</b><br><i>– ' + esc(d.con) + '</i></p></article>';
  }
  fetch(BASE + 'data/ai-tools.json').then(function (r) { return r.json(); }).then(function (d) {
    var top = $('#tools-top');
    if (top) {
      var list = d.tools.filter(function (t) { return t.top; }).sort(function (a, b) { return a.top - b.top; }).slice(0, 5);
      top.innerHTML = list.map(function (t, i) {
        var u = LANG === 'vi' ? t.use : (t[LANG] || t).use;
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
      fl.innerHTML = d.cats.map(function (c) { return '<button type="button" data-c="' + c.id + '">' + esc(LANG === 'vi' ? c.label : c['label_' + LANG]) + '</button>'; }).join('');
      fl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cur = b.dataset.c; draw(); } });
      var n = $('#tools-note'); if (n) n.textContent = (LANG === 'vi' ? d.note : d['note_' + LANG]) + L.upd + d.updated + (LANG === 'zh' ? '）' : ')');
      draw();
    }
  }).catch(function () {
    ['#tools-top', '#tools-full'].forEach(function (s) { var e = $(s); if (e) e.innerHTML = '<li class="stamp">' + L.fail + '</li>'; });
  });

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
    if (ghEl) ghEl.innerHTML = (data.gh || []).slice(0, ghMax).map(function (r) {
      return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.name) + '</a><span style="color:var(--ink2);font-size:14px">' + esc((r.desc || '').slice(0, 120)) + '</span><small><span>★ ' + (r.stars || 0).toLocaleString(L.loc) + '</span>' + (r.lang ? '<span>' + esc(r.lang) + '</span>' : '') + '<span>' + L.made + esc((r.created || '').slice(0, 10)) + '</span></small></li>';
    }).join('') || '<li class="stamp">' + L.none + '</li>';
    if (nwEl) nwEl.innerHTML = (data.news || []).slice(0, nwMax).map(function (n) {
      return '<li><a href="' + esc(n.url) + '" target="_blank" rel="noopener">' + esc(n.title) + '</a><small><span>▲ ' + (n.points || 0) + '</span><span>' + esc(n.host || '') + '</span><span>' + (n.ts ? ago(n.ts) : '') + '</span></small></li>';
    }).join('') || '<li class="stamp">' + L.none + '</li>';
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
