// Mô hình Hologram 3D thuần canvas (không video, không thư viện) — nhẹ, tự dừng khi ra khỏi màn hình.
(function () {
  'use strict';
  var cv = document.getElementById('holo');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, visible = true, t = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    var r = cv.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Icosphere: 12 đỉnh gốc + chia 1 lần
  var X = 0.525731112119133606, Z = 0.850650808352039932;
  var V = [[-X,0,Z],[X,0,Z],[-X,0,-Z],[X,0,-Z],[0,Z,X],[0,Z,-X],[0,-Z,X],[0,-Z,-X],[Z,X,0],[-Z,X,0],[Z,-X,0],[-Z,-X,0]];
  var F = [[0,4,1],[0,9,4],[9,5,4],[4,5,8],[4,8,1],[8,10,1],[8,3,10],[5,3,8],[5,2,3],[2,7,3],[7,10,3],[7,6,10],[7,11,6],[11,0,6],[0,1,6],[6,1,10],[9,0,11],[9,11,2],[9,2,5],[7,2,11]];
  var cache = {};
  function mid(a, b) {
    var k = a < b ? a + '_' + b : b + '_' + a;
    if (cache[k] != null) return cache[k];
    var p = [(V[a][0] + V[b][0]) / 2, (V[a][1] + V[b][1]) / 2, (V[a][2] + V[b][2]) / 2];
    var l = Math.hypot(p[0], p[1], p[2]); V.push([p[0] / l, p[1] / l, p[2] / l]);
    return (cache[k] = V.length - 1);
  }
  var F2 = [];
  F.forEach(function (f) { var a = mid(f[0], f[1]), b = mid(f[1], f[2]), c = mid(f[2], f[0]); F2.push([f[0], a, c], [f[1], b, a], [f[2], c, b], [a, b, c]); });
  var edges = {}; F2.forEach(function (f) { for (var i = 0; i < 3; i++) { var a = f[i], b = f[(i + 1) % 3]; edges[a < b ? a + '_' + b : b + '_' + a] = [a, b]; } });
  var E = Object.keys(edges).map(function (k) { return edges[k]; });
  var P = []; for (var i = 0; i < 70; i++) { var u = Math.random() * 6.283, v = Math.acos(2 * Math.random() - 1), r = 1.15 + Math.random() * .7; P.push([r * Math.sin(v) * Math.cos(u), r * Math.cos(v), r * Math.sin(v) * Math.sin(u), Math.random()]); }

  function rot(p, ax, ay) {
    var x = p[0], y = p[1], z = p[2];
    var cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
    var x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    var y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
    return [x1, y1, z2];
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    var cx = W / 2, cy = H / 2 + 6, s = Math.min(W, H) * 0.33, ax = .35 + Math.sin(t * .4) * .12, ay = t * .6;
    // đĩa phát sáng
    var g = ctx.createRadialGradient(cx, cy + s * 1.15, 4, cx, cy + s * 1.15, s * 1.4);
    g.addColorStop(0, 'rgba(56,189,248,.45)'); g.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy + s * 1.15, s * 1.4, s * .32, 0, 0, 6.283); ctx.fill();
    // cạnh
    var R = V.map(function (p) { return rot(p, ax, ay); });
    ctx.lineWidth = 1;
    E.forEach(function (e) {
      var a = R[e[0]], b = R[e[1]], d = (a[2] + b[2]) / 2;
      ctx.strokeStyle = 'rgba(' + (d > 0 ? '125,211,252' : '139,92,246') + ',' + (0.18 + 0.4 * (d + 1) / 2).toFixed(3) + ')';
      ctx.beginPath(); ctx.moveTo(cx + a[0] * s, cy + a[1] * s); ctx.lineTo(cx + b[0] * s, cy + b[1] * s); ctx.stroke();
    });
    // đỉnh
    R.forEach(function (p, i) {
      if (i > 41) return;
      ctx.fillStyle = 'rgba(224,245,255,' + (0.35 + 0.5 * (p[2] + 1) / 2).toFixed(2) + ')';
      ctx.beginPath(); ctx.arc(cx + p[0] * s, cy + p[1] * s, 1.6 + (p[2] + 1), 0, 6.283); ctx.fill();
    });
    // hạt dữ liệu
    P.forEach(function (p) {
      var q = rot(p, ax * .5, -ay * .7), a = 0.25 + 0.6 * Math.abs(Math.sin(t * 1.2 + p[3] * 9));
      ctx.fillStyle = 'rgba(167,243,208,' + a.toFixed(2) + ')';
      ctx.fillRect(cx + q[0] * s, cy + q[1] * s, 2, 2);
    });
    // vòng quét
    ctx.strokeStyle = 'rgba(56,189,248,.5)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(cx, cy, s * 1.45, s * .42, 0, t * 1.4, t * 1.4 + 2.2); ctx.stroke();
  }
  function loop(ts) {
    if (visible && !reduce) { t = ts / 1000; frame(); }
    requestAnimationFrame(loop);
  }
  resize(); window.addEventListener('resize', resize);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(cv);
  if (reduce) { t = 1.2; frame(); } else requestAnimationFrame(loop);
})();
