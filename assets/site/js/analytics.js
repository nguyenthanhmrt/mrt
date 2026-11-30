// Đếm lượt xem ẩn danh (quốc gia do Cloudflare suy ra phía máy chủ). Không gửi IP, không cookie. Tôn trọng Do Not Track.
(function () {
  'use strict';
  try {
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;
    var host = location.hostname;
    if (!/(^|\.)nguyenthanhazt\.tech$/.test(host)) return;          // chỉ đếm trên tên miền thật
    var ep = window.SITE && window.SITE.analytics; if (!ep) return;
    var vid = localStorage.getItem('nt_vid');
    if (!vid) { var a = new Uint8Array(8); crypto.getRandomValues(a); vid = Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); localStorage.setItem('nt_vid', vid); }
    var ref = ''; try { ref = document.referrer ? new URL(document.referrer).hostname : ''; if (ref === host) ref = ''; } catch (e) { }
    var body = JSON.stringify({ p: location.pathname, l: document.documentElement.lang || '', r: ref, v: vid, w: screen.width });
    if (navigator.sendBeacon) navigator.sendBeacon(ep + '/hit', body);
    else fetch(ep + '/hit', { method: 'POST', body: body, keepalive: true, mode: 'no-cors' });
  } catch (e) { /* bỏ qua mọi lỗi để không ảnh hưởng trang */ }
})();
