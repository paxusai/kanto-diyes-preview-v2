/*!
 * Kanto Diyes — opening sequence "Fanned, Basted, Branded"
 *
 *  1. A bed of charcoal, seen from above, is fanned to life: glow sweeps
 *     across the coals and back, the way inasal stalls fan their grills.
 *  2. The iron grill grate slides in over the coals, bar by bar.
 *  3. A stroke of annatto (achuete) baste is brushed across the grate.
 *  4. "KANTO DIYES" is seared into the baste, smoke lifts off it, and the
 *     round "10" logo badge is stamped beside it.
 *  5. To enter, the grate opens: every bar slides away, alternating left and
 *     right, revealing the homepage between them.
 *
 * Plain JS and canvas, no dependencies. Runs before the app bundle so it
 * paints at once. The app talks to it through window.KDOpener:
 *   KDOpener.bind(onDone)  – the app's "loader finished" callback
 *   KDOpener.ready()       – the hero scene has drawn its first frame
 */
(function () {
  'use strict';
  var w = window, d = document;
  if (w.KDOpener) return;

  var RM = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Timeline, in ms
  var T = {
    coals: [0, 450],
    fan1: [150, 950],
    fan2: [850, 1550],
    heat: [200, 1700],
    bars: 1000, barDur: 520, barGap: 30,
    baste: [1850, 2450],
    brand: [2400, 2950],
    smoke: [2400, 2950],
    badge: [2750, 3100],
    type: [2850, 3350],
    end: 3350,   // earliest moment the opener may leave
    cap: 6000,   // leave by now even if the hero scene is still loading
    hard: 9000   // the app never answered: get out of the way regardless
  };

  var clamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var seg = function (t, r) { return clamp((t - r[0]) / (r[1] - r[0])); };
  var outCubic = function (x) { return 1 - Math.pow(1 - x, 3); };
  var inOutCubic = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var outBack = function (x) { var c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  function rng(seed) {
    return function () {
      seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var FD = '"Big Shoulders Display",Impact,"Arial Narrow",sans-serif';
  var FS = '"Fraunces Variable","Iowan Old Style",Georgia,serif';
  var FM = '"Manrope Variable",ui-sans-serif,system-ui,sans-serif';

  /* ---------- shell ---------- */
  var style = d.createElement('style');
  style.textContent =
    '.kdo{position:fixed;inset:0;z-index:100;background:#0d0b09;overflow:hidden;contain:strict;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    '.kdo.kdo-out{background:transparent;pointer-events:none}' +
    '.kdo canvas{position:absolute;inset:0;width:100%;height:100%;display:block}' +
    '.kdo-skip{position:absolute;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:1;padding:12px;border:0;background:none;cursor:pointer;font:700 .64rem/1 ' + FM + ';letter-spacing:.24em;text-transform:uppercase;color:#9d907c;text-shadow:0 1px 6px #0d0b09;opacity:0;transition:opacity .6s ease,color .2s ease}' +
    '.kdo.show-skip .kdo-skip{opacity:1}.kdo.kdo-out .kdo-skip{opacity:0;transition-duration:.2s}' +
    '.kdo-skip:hover,.kdo-skip:focus-visible{color:#f4ecdc}.kdo-skip:focus-visible{outline:1px solid #ff8f3d;outline-offset:2px}';
  d.head.appendChild(style);

  var root = d.createElement('div');
  root.className = 'kdo';
  root.setAttribute('role', 'status');
  root.setAttribute('aria-live', 'polite');
  root.setAttribute('aria-label', 'Loading Kanto Diyes');
  root.innerHTML = '<canvas aria-hidden="true"></canvas><button type="button" class="kdo-skip">Skip intro</button>';
  d.body.insertBefore(root, d.body.firstChild);

  var cv = root.querySelector('canvas');
  var c = cv.getContext('2d');
  var skipBtn = root.querySelector('.kdo-skip');

  /* ---------- layout & pre-rendered layers ---------- */
  var W, H, DPR, CDPR;
  var coalBase, coalHot, bar, band, brand, badge, type, smokeSprite;
  var n, pitch, bt, centers = [];
  var cy, fs, bandH, bandY, badgeX, textX0, textW;

  function layer(wpx, hpx, dpr) {
    var el = d.createElement('canvas');
    el.width = Math.max(1, Math.round(wpx * dpr));
    el.height = Math.max(1, Math.round(hpx * dpr));
    var x = el.getContext('2d');
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { c: el, x: x, w: wpx, h: hpx };
  }

  function poly(x, pts) {
    x.beginPath();
    x.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]);
    x.closePath();
  }

  function buildCoals() {
    var r = rng(1010);
    coalBase = layer(W, H, CDPR);
    coalHot = layer(W, H, CDPR);
    var b = coalBase.x, h = coalHot.x;
    // cold: black gaps between dull lumps. hot: fire showing through the gaps,
    // lumps with ember-dark faces, glowing cracks and white-ash rims.
    b.fillStyle = '#050404';
    b.fillRect(0, 0, W, H);
    var bg = h.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, Math.max(W, H) * 0.75);
    bg.addColorStop(0, '#ffa040');
    bg.addColorStop(0.45, '#f0531f');
    bg.addColorStop(0.8, '#a8300f');
    bg.addColorStop(1, '#6a1805');
    h.fillStyle = bg;
    h.fillRect(0, 0, W, H);

    var cell = Math.max(34, Math.min(64, Math.min(W, H) / 9));
    var row = 0;
    for (var gy = -cell * 0.5; gy < H + cell; gy += cell * 0.7, row++) {
      for (var gx = -cell * 0.5 + (row % 2) * cell * 0.45; gx < W + cell; gx += cell * 0.78) {
        var x = gx + (r() - 0.5) * cell * 0.55, y = gy + (r() - 0.5) * cell * 0.55;
        var rad = cell * (0.5 + r() * 0.32);
        var k = 5 + ((r() * 4) | 0), rot = r() * 6.283, sq = 0.72 + r() * 0.28, pts = [];
        for (var j = 0; j < k; j++) {
          var a = rot + ((j + (r() - 0.5) * 0.5) / k) * 6.283, rr = rad * (0.62 + r() * 0.42);
          pts.push(x + Math.cos(a) * rr, y + Math.sin(a) * rr * sq);
        }
        var lit = r();
        // cold lump: dark charcoal with ashy edges
        poly(b, pts);
        var lg = b.createLinearGradient(x - rad, y - rad, x + rad, y + rad);
        lg.addColorStop(0, '#2f2924');
        lg.addColorStop(1, '#0c0a08');
        b.fillStyle = lg;
        b.fill();
        b.strokeStyle = 'rgba(176,166,150,.18)';
        b.lineWidth = 1;
        b.stroke();
        // hot lump
        poly(h, pts);
        var hg = h.createLinearGradient(x - rad, y - rad, x + rad, y + rad);
        hg.addColorStop(0, lit > 0.6 ? '#9a3410' : '#6a2209');
        hg.addColorStop(1, '#1a0703');
        h.fillStyle = hg;
        h.fill();
        if (lit > 0.35) {
          var sg = h.createRadialGradient(x + (r() - 0.5) * rad * 0.6, y + (r() - 0.5) * rad * 0.6, 0, x, y, rad);
          sg.addColorStop(0, 'rgba(255,150,60,' + (0.25 + lit * 0.45).toFixed(3) + ')');
          sg.addColorStop(1, 'rgba(255,90,31,0)');
          h.fillStyle = sg;
          h.fill();
        }
        h.strokeStyle = 'rgba(244,228,206,' + (0.2 + r() * 0.25).toFixed(3) + ')';
        h.lineWidth = 1.1;
        h.stroke();
        h.strokeStyle = 'rgba(255,' + (150 + ((r() * 60) | 0)) + ',70,.85)';
        h.lineWidth = 0.8 + r() * 1.2;
        h.beginPath();
        h.moveTo(x + (r() - 0.5) * rad, y - rad * 0.55);
        h.lineTo(x + (r() - 0.5) * rad * 0.7, y + (r() - 0.5) * rad * 0.3);
        h.lineTo(x + (r() - 0.5) * rad, y + rad * 0.5);
        h.stroke();
      }
    }
  }

  function buildBars() {
    pitch = Math.max(46, Math.min(84, H / 11));
    bt = pitch * 0.5;
    var half = Math.ceil(H / 2 / pitch) + 1;
    n = half * 2 + 1;
    centers = [];
    for (var i = 0; i < n; i++) centers.push(H / 2 + (i - half) * pitch);
    bar = layer(W, bt, DPR);
    var x = bar.x;
    var g = x.createLinearGradient(0, 0, 0, bt);
    g.addColorStop(0, '#4a3a2e');
    g.addColorStop(0.12, '#2a211b');
    g.addColorStop(0.5, '#15110e');
    g.addColorStop(0.88, '#0a0807');
    g.addColorStop(1, '#2a160b');
    x.fillStyle = g;
    x.fillRect(0, 0, W, bt);
    // coal light catching both edges of the bar
    x.fillStyle = 'rgba(255,150,80,.55)';
    x.fillRect(0, 0, W, 1.2);
    x.fillStyle = 'rgba(255,110,50,.35)';
    x.fillRect(0, bt - 1.2, W, 1.2);
    // a faint brushed-metal sheen
    var sh = x.createLinearGradient(0, 0, W, 0);
    sh.addColorStop(0, 'rgba(255,220,180,0)');
    sh.addColorStop(0.5, 'rgba(255,220,180,.06)');
    sh.addColorStop(1, 'rgba(255,220,180,0)');
    x.fillStyle = sh;
    x.fillRect(0, bt * 0.1, W, bt * 0.35);
  }

  function buildText() {
    var r = rng(2023);
    var m0 = d.createElement('canvas').getContext('2d');
    m0.font = '900 100px ' + FD;
    var ratio = m0.measureText('KANTO DIYES').width / 100;
    fs = Math.max(40, Math.min(H * 0.19, 210, (W * 0.84) / (ratio + 0.16 + 0.62)));
    textW = ratio * fs;
    var D = fs * 0.62, gap = fs * 0.16, total = textW + gap + D;
    textX0 = W / 2 - total / 2;
    badgeX = textX0 + textW + gap + D / 2;
    cy = H * 0.47;
    bandH = fs * 1.34;
    var mg = bandH * 0.2;
    bandY = cy - bandH / 2 - mg;

    /* annatto baste: a ragged, streaky, glossy brush stroke */
    band = layer(W, bandH + mg * 2, DPR);
    var x = band.x, x0 = W * 0.025, x1 = W * 0.975, top = mg, bot = mg + bandH, px, py;
    x.beginPath();
    x.moveTo(x0, top);
    for (px = x0; px <= x1; px += 8) x.lineTo(px, top + (r() - 0.5) * bandH * 0.05 + Math.sin(px * 0.01) * bandH * 0.03);
    for (py = top; py <= bot; py += 3) x.lineTo(x1 - r() * W * 0.022, py);
    for (px = x1; px >= x0; px -= 8) x.lineTo(px, bot + (r() - 0.5) * bandH * 0.05 + Math.sin(px * 0.013 + 1) * bandH * 0.03);
    for (py = bot; py >= top; py -= 3) x.lineTo(x0 + r() * W * 0.016, py);
    x.closePath();
    x.save();
    x.clip();
    var bgr = x.createLinearGradient(0, top - bandH * 0.05, 0, bot + bandH * 0.05);
    bgr.addColorStop(0, '#a3240c');
    bgr.addColorStop(0.18, '#e0461a');
    bgr.addColorStop(0.45, '#ff6a2b');
    bgr.addColorStop(0.6, '#ff8f3d');
    bgr.addColorStop(0.82, '#e0461a');
    bgr.addColorStop(1, '#8e1f08');
    x.fillStyle = bgr;
    x.fillRect(0, 0, W, band.h);
    for (var k = 0; k < 130; k++) {
      var sy = top + r() * bandH;
      x.lineWidth = 0.5 + r() * 2.2;
      x.strokeStyle = r() < 0.5 ? 'rgba(255,214,150,' + (0.05 + r() * 0.16).toFixed(3) + ')' : 'rgba(110,20,4,' + (0.1 + r() * 0.22).toFixed(3) + ')';
      x.beginPath();
      var sx0 = x0 + r() * W * 0.2, sx1 = x1 - r() * W * 0.2;
      x.moveTo(sx0, sy);
      for (px = sx0; px <= sx1; px += 40) x.lineTo(px, sy + Math.sin(px * 0.004 + k) * 1.8);
      x.stroke();
    }
    var gl = x.createLinearGradient(0, top + bandH * 0.1, 0, top + bandH * 0.45);
    gl.addColorStop(0, 'rgba(255,240,210,0)');
    gl.addColorStop(0.4, 'rgba(255,240,210,.26)');
    gl.addColorStop(1, 'rgba(255,240,210,0)');
    x.fillStyle = gl;
    x.fillRect(0, top, W, bandH * 0.5);
    var sd = x.createLinearGradient(0, bot - bandH * 0.3, 0, bot);
    sd.addColorStop(0, 'rgba(80,12,2,0)');
    sd.addColorStop(1, 'rgba(80,12,2,.4)');
    x.fillStyle = sd;
    x.fillRect(0, bot - bandH * 0.3, W, bandH * 0.3);
    x.restore();

    /* seared wordmark */
    brand = layer(W, band.h, DPR);
    x = brand.x;
    x.font = '900 ' + fs + 'px ' + FD;
    x.textBaseline = 'alphabetic';
    var asc = x.measureText('K').actualBoundingBoxAscent || fs * 0.72;
    var by = mg + bandH / 2 + asc / 2;
    // pressed-in edge: a light lip just below the burn
    x.fillStyle = 'rgba(255,214,160,.45)';
    x.fillText('KANTO DIYES', textX0, by + Math.max(1.5, fs * 0.014));
    x.shadowColor = 'rgba(60,10,0,.85)';
    x.shadowBlur = fs * 0.09;
    x.fillStyle = '#1c0a04';
    x.fillText('KANTO DIYES', textX0, by);
    x.shadowBlur = 0;
    var tg = x.createLinearGradient(0, by - asc, 0, by);
    tg.addColorStop(0, '#120604');
    tg.addColorStop(1, '#2e1006');
    x.fillStyle = tg;
    x.fillText('KANTO DIYES', textX0, by);
    x.strokeStyle = 'rgba(255,196,120,.35)';
    x.lineWidth = Math.max(1, fs * 0.01);
    x.strokeText('KANTO DIYES', textX0, by);

    /* the "10" badge, as in the site's logo */
    var bs = D * 1.6;
    badge = layer(bs, bs, DPR);
    x = badge.x;
    var bc = bs / 2;
    x.shadowColor = 'rgba(13,11,9,.7)';
    x.shadowBlur = D * 0.15;
    x.beginPath();
    x.arc(bc, bc, D / 2, 0, 6.283);
    var rgb = x.createRadialGradient(bc, bc + D * 0.15, 0, bc, bc + D * 0.15, D * 0.62);
    rgb.addColorStop(0, '#ffb347');
    rgb.addColorStop(0.55, '#ff5a1f');
    rgb.addColorStop(1, '#a3240c');
    x.fillStyle = rgb;
    x.fill();
    x.shadowBlur = 0;
    x.lineWidth = D * 0.06;
    x.strokeStyle = '#0d0b09';
    x.stroke();
    x.font = '900 ' + D * 0.52 + 'px ' + FD;
    x.textAlign = 'center';
    var a10 = x.measureText('10').actualBoundingBoxAscent || D * 0.38;
    x.fillStyle = '#0d0b09';
    x.fillText('10', bc, bc + a10 / 2);

    /* eyebrow + tagline, with a smoky shadow behind them for legibility */
    type = layer(W, H, DPR);
    x = type.x;
    var bTop = cy - bandH / 2, bBot = cy + bandH / 2, reach = Math.max(70, fs * 0.95);
    var up = x.createLinearGradient(0, bTop - reach, 0, bTop);
    up.addColorStop(0, 'rgba(13,11,9,0)');
    up.addColorStop(0.55, 'rgba(13,11,9,.78)');
    up.addColorStop(1, 'rgba(13,11,9,.6)');
    x.fillStyle = up;
    x.fillRect(0, bTop - reach, W, reach);
    var dn = x.createLinearGradient(0, bBot, 0, bBot + reach);
    dn.addColorStop(0, 'rgba(13,11,9,.6)');
    dn.addColorStop(0.45, 'rgba(13,11,9,.78)');
    dn.addColorStop(1, 'rgba(13,11,9,0)');
    x.fillStyle = dn;
    x.fillRect(0, bBot, W, reach);

    var ey = Math.max(10, Math.min(13, fs * 0.13));
    x.font = '700 ' + ey + 'px ' + FM;
    if ('letterSpacing' in x) x.letterSpacing = (ey * 0.28).toFixed(2) + 'px';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillStyle = '#d9cdb6';
    x.fillText('CHARCOAL-GRILLED  ·  GARAPAN, SAIPAN', W / 2, bTop - Math.max(22, fs * 0.3));
    if ('letterSpacing' in x) x.letterSpacing = '0px';

    var tgs = Math.max(13, Math.min(18, fs * 0.2));
    x.font = 'italic 400 ' + tgs + 'px ' + FS;
    x.textAlign = 'left';
    var parts = [['kanto ', '#9d907c'], ['/', '#5a4f43'], [' street corner  ·  diyes ', '#9d907c'], ['/', '#5a4f43'], [' ten', '#9d907c']];
    var tw = 0, i;
    for (i = 0; i < parts.length; i++) tw += x.measureText(parts[i][0]).width;
    var tx = W / 2 - tw / 2, ty = bBot + Math.max(24, fs * 0.36);
    for (i = 0; i < parts.length; i++) {
      x.fillStyle = parts[i][1];
      x.fillText(parts[i][0], tx, ty);
      tx += x.measureText(parts[i][0]).width;
    }
  }

  function buildSprite() {
    smokeSprite = layer(64, 64, 1);
    var x = smokeSprite.x;
    var g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(225,214,198,.55)');
    g.addColorStop(0.5, 'rgba(225,214,198,.2)');
    g.addColorStop(1, 'rgba(225,214,198,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
  }

  function resize() {
    if (state === 1) return; // mid-exit: keep the snapshot as it is
    W = root.clientWidth || w.innerWidth;
    H = root.clientHeight || w.innerHeight;
    DPR = Math.min(w.devicePixelRatio || 1, W < 760 ? 1.75 : 2);
    CDPR = Math.min(DPR, 1.25); // the coal bed is soft glow; it doesn't need full resolution
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    buildCoals();
    buildBars();
    buildText();
  }

  /* ---------- particles: 1 spark, 2 baste droplet, 3 smoke ---------- */
  var P = [], splats = [], MAXP = 160;
  function emit(x, y, vx, vy, life, size, kind) {
    if (P.length >= MAXP) return;
    P.push({ x: x, y: y, vx: vx, vy: vy, l: 0, m: life, s: size, k: kind, ph: Math.random() * 6.283 });
  }
  function stepParticles(dt) {
    for (var i = P.length - 1; i >= 0; i--) {
      var p = P[i];
      p.l += dt;
      if (p.k === 1) {
        p.vy -= 0.00003 * dt;
        p.vx *= 0.992;
        p.vx += Math.sin(p.ph + p.l * 0.004) * 0.0004 * dt;
      } else if (p.k === 2) {
        p.vx *= 0.95;
        p.vy *= 0.95;
      } else {
        p.vx *= 0.995;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.l >= p.m || p.y < -40) {
        if (p.k === 2 && splats.length < 70) splats.push({ x: p.x, y: p.y, r: p.s });
        P.splice(i, 1);
      }
    }
  }
  function drawParticles() {
    for (var i = 0; i < P.length; i++) {
      var p = P[i], f = p.l / p.m, a;
      if (p.k === 3) {
        a = Math.sin(f * Math.PI) * 0.42;
        var s = p.s * (0.5 + f * 0.9);
        c.globalCompositeOperation = 'source-over';
        c.globalAlpha = a;
        c.drawImage(smokeSprite.c, p.x - s, p.y - s, s * 2, s * 2);
      } else if (p.k === 2) {
        c.globalCompositeOperation = 'source-over';
        c.globalAlpha = 1;
        c.fillStyle = '#ff6a2b';
        c.beginPath();
        c.arc(p.x, p.y, p.s, 0, 6.283);
        c.fill();
      } else {
        a = (1 - f) * (0.55 + 0.45 * Math.sin(p.ph + p.l * 0.025));
        if (a <= 0.01) continue;
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = 1;
        c.fillStyle = 'rgba(255,' + Math.round(214 - 150 * f) + ',' + Math.round(110 - 90 * f) + ',' + a.toFixed(3) + ')';
        c.beginPath();
        c.arc(p.x, p.y, p.s * (1 - f * 0.5), 0, 6.283);
        c.fill();
      }
    }
    c.globalCompositeOperation = 'source-over';
    c.globalAlpha = 1;
  }

  /* ---------- frame ---------- */
  var fanDir = 1;
  function draw(t, dt, live) {
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#0d0b09';
    c.fillRect(0, 0, W, H);

    // 1. coals, fanned to life
    var ci = outCubic(seg(t, T.coals));
    c.globalAlpha = ci;
    c.drawImage(coalBase.c, 0, 0, W, H);
    var hb = lerp(0.12, 0.6, inOutCubic(seg(t, T.heat)));
    var f1 = seg(t, T.fan1), f2 = seg(t, T.fan2);
    var fx1 = lerp(-0.2 * W, 1.2 * W, inOutCubic(f1)), fx2 = lerp(1.2 * W, -0.2 * W, inOutCubic(f2));
    var a1 = f1 > 0 && f1 < 1 ? Math.sin(f1 * Math.PI) : 0;
    var a2 = f2 > 0 && f2 < 1 ? Math.sin(f2 * Math.PI) * 0.8 : 0;
    var S = 40, cw = coalHot.c.width;
    for (var i = 0; i < S; i++) {
      var s0 = Math.floor((i / S) * cw), s1 = Math.floor(((i + 1) / S) * cw);
      var x = ((s0 + s1) / 2 / cw) * W;
      var g1 = a1 * Math.exp(-Math.pow((x - fx1) / (W * 0.22), 2));
      var g2 = a2 * Math.exp(-Math.pow((x - fx2) / (W * 0.22), 2));
      var hv = (hb + 0.6 * g1 + 0.5 * g2 + 0.05 * Math.sin(t * 0.008 + i * 1.3)) * ci;
      if (hv <= 0.01) continue;
      c.globalAlpha = clamp(hv);
      c.drawImage(coalHot.c, s0, 0, s1 - s0, coalHot.c.height, (s0 / cw) * W, 0, ((s1 - s0) / cw) * W, H);
    }
    c.globalAlpha = 1;
    if (live) {
      var fa = Math.max(a1, a2), fxp = a1 >= a2 ? fx1 : fx2;
      fanDir = a1 >= a2 ? 1 : -1;
      if (fa > 0.25 && Math.random() < dt * 0.09 * fa) {
        emit(fxp + (Math.random() - 0.5) * W * 0.1, Math.random() * H, fanDir * (0.15 + Math.random() * 0.35), -(0.03 + Math.random() * 0.12), 700 + Math.random() * 700, 0.9 + Math.random() * 1.4, 1);
      }
      if (t > T.heat[1] && Math.random() < dt * 0.025) {
        emit(Math.random() * W, H * (0.2 + Math.random() * 0.8), (Math.random() - 0.5) * 0.04, -(0.04 + Math.random() * 0.14), 1400 + Math.random() * 1400, 0.8 + Math.random() * 1.3, 1);
      }
    }

    // 2. grill grate slides in, bar by bar
    for (i = 0; i < n; i++) {
      var st = T.bars + i * T.barGap;
      var tb = seg(t, [st, st + T.barDur]);
      if (tb <= 0) continue;
      var dir = i % 2 ? 1 : -1;
      c.drawImage(bar.c, dir * (1 - outCubic(tb)) * (W + 40), centers[i] - bt / 2, W, bt);
    }

    // baste drips left on the grate
    if (splats.length) {
      c.fillStyle = 'rgba(224,70,26,.85)';
      for (i = 0; i < splats.length; i++) {
        c.beginPath();
        c.arc(splats[i].x, splats[i].y, splats[i].r, 0, 6.283);
        c.fill();
      }
    }

    // 3. annatto baste brushed across
    var pb = inOutCubic(seg(t, T.baste));
    if (pb > 0) {
      var xr = lerp(W * 0.02, W * 1.02, pb), bl = bandH * 0.25;
      c.save();
      c.beginPath();
      c.moveTo(0, bandY);
      c.lineTo(xr - bl, bandY);
      c.quadraticCurveTo(xr + bl, bandY + band.h / 2, xr - bl, bandY + band.h);
      c.lineTo(0, bandY + band.h);
      c.closePath();
      c.clip();
      c.drawImage(band.c, 0, bandY, W, band.h);
      c.restore();
      if (pb < 1) {
        var lg = c.createRadialGradient(xr, cy, 0, xr, cy, bandH * 0.8);
        lg.addColorStop(0, 'rgba(255,214,150,.4)');
        lg.addColorStop(1, 'rgba(255,214,150,0)');
        c.globalCompositeOperation = 'lighter';
        c.fillStyle = lg;
        c.fillRect(xr - bandH, cy - bandH, bandH * 2, bandH * 2);
        c.globalCompositeOperation = 'source-over';
        if (live && Math.random() < dt * 0.12) {
          var side = Math.random() < 0.5 ? -1 : 1;
          emit(xr, cy + side * bandH * (0.3 + Math.random() * 0.2), 0.25 + Math.random() * 0.45, side * (0.04 + Math.random() * 0.18), 220 + Math.random() * 260, 0.8 + Math.random() * 1.8, 2);
        }
      }
    }

    // 4. seared wordmark, smoke, stamped badge
    var pr = seg(t, T.brand);
    if (pr > 0) {
      c.globalAlpha = clamp(pr * 1.25) * (pr < 1 ? 0.82 + 0.18 * Math.sin(t * 0.06) : 1);
      c.drawImage(brand.c, 0, bandY, W, brand.h);
      c.globalAlpha = 1;
    }
    if (live) {
      var ps = seg(t, T.smoke);
      if (ps > 0 && ps < 1 && Math.random() < dt * 0.06) {
        emit(textX0 + Math.random() * textW, cy + (Math.random() - 0.5) * fs * 0.5, (Math.random() - 0.5) * 0.03, -(0.02 + Math.random() * 0.05), 900 + Math.random() * 700, fs * (0.35 + Math.random() * 0.35), 3);
        if (Math.random() < 0.5) emit(textX0 + Math.random() * textW, cy + (Math.random() - 0.5) * fs * 0.6, (Math.random() - 0.5) * 0.1, -(0.08 + Math.random() * 0.2), 600 + Math.random() * 700, 0.8 + Math.random() * 1.2, 1);
      }
    }
    var pg = seg(t, T.badge);
    if (pg > 0) {
      var sc = lerp(1.55, 1, outBack(pg));
      var bw = badge.w * sc;
      c.globalAlpha = clamp(pg * 2.5);
      c.drawImage(badge.c, badgeX - bw / 2, cy - bw / 2, bw, bw);
      c.globalAlpha = 1;
      if (live && !F.stamp && pg > 0.45) {
        F.stamp = 1;
        for (var q = 0; q < 18; q++) {
          var ang = (q / 18) * 6.283, sp = 0.12 + Math.random() * 0.2;
          emit(badgeX + Math.cos(ang) * fs * 0.32, cy + Math.sin(ang) * fs * 0.32, Math.cos(ang) * sp, Math.sin(ang) * sp, 400 + Math.random() * 400, 0.9 + Math.random(), 1);
        }
      }
    }

    // 5. eyebrow and tagline
    var py = outCubic(seg(t, T.type));
    if (py > 0) {
      c.globalAlpha = py;
      c.drawImage(type.c, 0, (1 - py) * 8, W, H);
      c.globalAlpha = 1;
    }

    drawParticles();
  }

  /* ---------- run ---------- */
  var t0 = performance.now(), last = t0, skipOff = 0;
  var state = 0; // 0 intro, 1 leaving, 2 gone
  var isReady = false, onDone = null, doneCalled = false, te = 0, raf = 0, snap = null;
  var F = {};

  buildSprite();
  resize();
  if (d.fonts && d.fonts.load) {
    Promise.all([
      d.fonts.load('900 100px "Big Shoulders Display"'),
      d.fonts.load('italic 400 18px "Fraunces Variable"'),
      d.fonts.load('700 12px "Manrope Variable"')
    ]).then(function () { if (state === 0) buildText(); }, function () {});
  }
  w.addEventListener('resize', resize);

  function callDone() {
    if (doneCalled || !onDone) return;
    doneCalled = true;
    try { onDone(); } catch (e) { setTimeout(function () { throw e; }); }
  }

  function startExit(now) {
    state = 1;
    te = now;
    root.classList.remove('show-skip');
    root.setAttribute('aria-label', 'Loaded');
    if (RM) return;
    snap = d.createElement('canvas');
    snap.width = cv.width;
    snap.height = cv.height;
    snap.getContext('2d').drawImage(cv, 0, 0);
    root.classList.add('kdo-out');
  }

  function exitStep(now) {
    var e = now - te;
    if (RM) {
      callDone();
      root.style.opacity = String(1 - clamp(e / 400));
      if (e >= 450) finish();
      return;
    }
    if (e >= 120) callDone();
    // the grate opens: each bar's strip slides away, alternating, from the centre out
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = 1;
    c.clearRect(0, 0, cv.width, cv.height);
    var mid = (n - 1) / 2, done = true;
    for (var i = 0; i < n; i++) {
      var y0 = Math.max(0, Math.round((centers[i] - pitch / 2) * DPR));
      var y1 = Math.min(cv.height, Math.round((centers[i] + pitch / 2) * DPR));
      if (y1 <= y0) continue;
      var p = inOutCubic(clamp((e - Math.abs(i - mid) * 28) / 640));
      if (p < 1) done = false; else continue;
      var dx = (i % 2 ? 1 : -1) * p * cv.width * 1.04;
      c.drawImage(snap, 0, y0, cv.width, y1 - y0, dx, y0, cv.width, y1 - y0);
    }
    if (done) finish();
  }

  function finish() {
    state = 2;
    cancelAnimationFrame(raf);
    w.removeEventListener('resize', resize);
    d.removeEventListener('keydown', onKey);
    if (root.parentNode) root.parentNode.removeChild(root);
    if (style.parentNode) style.parentNode.removeChild(style);
    P.length = 0;
    snap = coalBase = coalHot = bar = band = brand = badge = type = null;
  }

  function skip() {
    if (state !== 0) return;
    var real = performance.now() - t0;
    if (real + skipOff < T.end) skipOff = T.end - real;
  }
  function onKey(ev) { if (ev.key === 'Escape') skip(); }
  skipBtn.addEventListener('click', skip);
  d.addEventListener('keydown', onKey);

  function tick(now) {
    if (state === 2) return;
    var real = now - t0;
    var t = RM ? 5000 : real + skipOff;
    var dt = Math.min(50, now - last);
    last = now;

    if (state === 0) {
      if (!RM && !F.skip && real > 700) { F.skip = 1; root.classList.add('show-skip'); }
      if (!RM) stepParticles(dt);
      draw(t, dt, !RM);
      if (t >= T.end && real >= (RM ? 600 : 0) && onDone && (isReady || real >= T.cap)) startExit(now);
      else if (real >= T.hard) startExit(now); // the app never bound: don't trap the visitor
    }
    if (state === 1) exitStep(now);
    if (state !== 2) raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  w.KDOpener = {
    bind: function (cb) {
      if (typeof cb !== 'function') return;
      onDone = cb;
      if (state !== 0) callDone(); // already leaving or gone (hard timeout): release the page now
    },
    ready: function () { isReady = true; },
    skip: skip
  };
})();
