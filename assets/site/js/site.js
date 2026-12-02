(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Menu mobile
  var burger = $('.burger'), nav = $('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); }); });
  }

  // Nút liên hệ: chỉ hiện nút nào có cấu hình
  var S = window.SITE || {};
  $$('[data-contact]').forEach(function (el) {
    var k = el.getAttribute('data-contact');
    var v = S[k];
    if (!v) { el.remove(); return; }
    el.href = k === 'email' ? 'mailto:' + v : v;
    if (k !== 'email') { el.target = '_blank'; el.rel = 'noopener'; }
    // Zalo trên máy tính mở ra trang đăng nhập trắng nếu khách chưa đăng nhập:
    // hiện luôn số điện thoại cạnh nút để khách gọi/nhắn trực tiếp được.
    if (k === 'zalo' && S.phone && !el.querySelector('[data-phone]')) {
      var ph = document.createElement('span');
      ph.className = 'zalo-ph';
      ph.textContent = ' ' + S.phone;
      el.appendChild(ph);
    }
    if (k === 'whatsapp' && S.whatsappPhone && !el.querySelector('[data-whatsapp-phone]')) {
      var wph = document.createElement('span');
      wph.className = 'zalo-ph';
      wph.textContent = ' ' + S.whatsappPhone;
      el.appendChild(wph);
    }
  });
  $$('[data-phone]').forEach(function (el) { el.textContent = S.phone || ''; });
  $$('[data-whatsapp-phone]').forEach(function (el) { el.textContent = S.whatsappPhone || ''; });

  // Menu ngôn ngữ: Esc hoặc bấm ra ngoài thì đóng
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    $$('details.lang[open]').forEach(function (d) { d.removeAttribute('open'); });
  });
  document.addEventListener('click', function (e) {
    $$('details.lang[open]').forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute('open'); });
  });

  // Hiện dần khi cuộn (tải lười các khối dưới Hero)
  var rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // Khối nạp muộn (script phụ chỉ tải khi gần tới vùng nhìn thấy)
  $$('[data-lazy-script]').forEach(function (host) {
    var src = host.getAttribute('data-lazy-script');
    var load = function () { if (host.__l) return; host.__l = 1; var s = document.createElement('script'); s.src = src; s.defer = true; document.body.appendChild(s); };
    if ('IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { load(); o.disconnect(); } }, { rootMargin: '300px' });
      o.observe(host);
    } else load();
  });

  var y = $('#yr'); if (y) y.textContent = new Date().getFullYear();
})();
