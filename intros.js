/* ================= KIRISH VARIANTLARI: index.html?intro=1..4 (0 = haker terminali) =================
   1 — Xat (konvert, mum muhr)     2 — Yulduzlar turkumi
   3 — Yurak urishi (EKG)          4 — Urug' unib chiqadi                                       */
(function () {
  const IV = +(new URLSearchParams(location.search).get("intro") || window.INTRO_DEFAULT || 0);
  if (!IV) return;
  term.classList.add("gone");
  const lay = document.createElement("div");
  lay.style.cssText = "position:fixed;inset:0;z-index:3;background:#000;cursor:pointer;transition:opacity 1.3s ease";
  const cv = document.createElement("canvas"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  lay.appendChild(cv); document.body.appendChild(lay);
  const g = cv.getContext("2d");
  let W, H, DPR;
  const fit = () => { DPR = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; g.setTransform(DPR, 0, 0, DPR, 0, 0); };
  addEventListener("resize", fit); fit();
  const FIN = 4.4, TAU = Math.PI * 2;
  const cl = x => Math.max(0, Math.min(1, x)), ez = x => { x = cl(x); return x * x * (3 - 2 * x); }, eo = x => 1 - Math.pow(1 - cl(x), 3), ei = x => Math.pow(cl(x), 3);
  const SCRIPT = '"Marck Script","Segoe Script",cursive';
  let t0 = -1, fired = false;

  // --- umumiy: matn, maslahat, zarrachalar, chaqnash ---
  function glowText(txt, x, y, size, col = "#ffe9f1", glow = "#ff3d7f", a = 1) {
    g.save(); g.globalAlpha = a; g.font = `${size}px ${SCRIPT}`; g.textAlign = "center"; g.textBaseline = "middle";
    g.shadowColor = glow; g.shadowBlur = size * .45; g.fillStyle = col; g.fillText(txt, x, y); g.restore();
  }
  function hint(now, a = 1) {
    g.save(); g.globalAlpha = a * (.35 + .4 * Math.abs(Math.sin(now / 700))); g.font = "italic 16px Georgia, serif";
    g.textAlign = "center"; g.fillStyle = "#ffd6e4"; g.fillText("ochish uchun bosing", W / 2, H - Math.max(46, H * .07)); g.restore();
  }
  const parts = [];
  function burst(x, y, n, spd, cols) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = spd * (.3 + Math.random());
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - spd * .2, life: 1, r: 2 + Math.random() * 5, c: cols[i % cols.length], rot: Math.random() * 6, petal: Math.random() < .6 }); } }
  function drawParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life -= dt * .7; if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.vy += 60 * dt; p.vx *= 1 - dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += dt * 3;
      g.save(); g.globalAlpha = p.life; g.fillStyle = p.c; g.translate(p.x, p.y); g.rotate(p.rot);
      g.beginPath(); p.petal ? g.ellipse(0, 0, p.r * 1.6, p.r * .7, 0, 0, TAU) : g.arc(0, 0, p.r * .5, 0, TAU); g.fill(); g.restore(); }
  }
  function flash(t) { const k = ez((t - (FIN - .35)) / .35); if (k <= 0) return;
    const r = g.createRadialGradient(W / 2, H * .45, 0, W / 2, H * .45, Math.max(W, H) * (.3 + k));
    r.addColorStop(0, `rgba(255,240,246,${k})`); r.addColorStop(.5, `rgba(255,120,170,${k * .6})`); r.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = r; g.fillRect(0, 0, W, H); }
  const stars = Array.from({ length: 240 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + .3, p: Math.random() * TAU, s: .6 + Math.random() * 2 }));
  function starfield(now, a = 1, pull = 0) {
    for (const s of stars) { let x = s.x * W, y = s.y * H; if (pull) { x += (W / 2 - x) * pull; y += (H * .45 - y) * pull; }
      g.globalAlpha = a * (.25 + .75 * Math.abs(Math.sin(now / 1000 * s.s + s.p))); g.fillStyle = "#fff"; g.fillRect(x, y, s.r, s.r); }
    g.globalAlpha = 1;
  }

  /* ========== 1) XAT: mum muhrli konvert ochiladi, ichidan xat chiqadi ========== */
  const halves = [];
  function letter(now, t) {
    const bg = g.createRadialGradient(W / 2, H * .5, 0, W / 2, H * .5, Math.max(W, H) * .8);
    bg.addColorStop(0, "#2a0d1a"); bg.addColorStop(1, "#060205"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    starfield(now, .5);
    const ew = Math.min(W * .8, 380), eh = ew * .64, cx = W / 2;
    const fall = ei((t - 3.3) / 1.0), cy = H * .56 + Math.sin(now / 900) * 6 * (t < 0 ? 1 : 0) + fall * H * .7;
    const L = cx - ew / 2, T = cy - eh / 2, B = cy + eh / 2, R = cx + ew / 2;
    const flapK = ez((t - .35) / .6), slide = ez((t - 1.0) / 1.0), lift = eo((t - 3.3) / 1.0);
    if (t < 0) glowText("Senga xat bor...", cx, T - eh * .55, Math.min(56, W * .12));
    // orqa devor
    g.fillStyle = "#d8c2a3"; g.fillRect(L, T, ew, eh);
    // ochilgan qopqoq (xatdan orqada)
    const flapY = T + eh * .56 * Math.cos(Math.PI * flapK);
    if (flapK > .5) { g.globalAlpha = 1 - fall; g.fillStyle = "#cdb593"; g.beginPath(); g.moveTo(L, T); g.lineTo(R, T); g.lineTo(cx, flapY); g.closePath(); g.fill(); g.globalAlpha = 1; }
    // xat
    if (t > .9) {
      const lw = ew * .86, lh = eh * 1.1, ly = T + eh * .08 - slide * eh * .98 - lift * H * .08, lx = cx - lw / 2, sc = 1 + lift * .12;
      g.save(); g.translate(cx, ly + lh / 2); g.scale(sc, sc); g.translate(-cx, -(ly + lh / 2));
      g.shadowColor = `rgba(255,120,170,${.2 + lift * .8})`; g.shadowBlur = 20 + lift * 50;
      const pg = g.createLinearGradient(0, ly, 0, ly + lh); pg.addColorStop(0, "#fffaf3"); pg.addColorStop(1, "#f6e9d8");
      g.fillStyle = pg; g.fillRect(lx, ly, lw, lh); g.shadowBlur = 0;
      g.strokeStyle = "rgba(180,140,120,.25)"; g.lineWidth = 1;
      for (let i = 1; i < 7; i++) { g.beginPath(); g.moveTo(lx + lw * .08, ly + lh * (.16 + i * .1)); g.lineTo(lx + lw * .92, ly + lh * (.16 + i * .1)); g.stroke(); }
      const txt = "о нас?", n = Math.floor(cl((t - 2.0) / 1.2) * (txt.length + .99));
      g.font = `${ew * .17}px ${SCRIPT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#7a1030";
      g.fillText(txt.slice(0, n), cx, ly + lh * .4);
      if (t > 3.0) { g.globalAlpha = ez((t - 3.0) / .4); g.fillStyle = "#c2185b"; g.font = `${ew * .08}px serif`; g.fillText("♥", cx, ly + lh * .62); g.globalAlpha = 1; }
      g.restore();
      if (t > 3.6 && !letter.b) { letter.b = 1; burst(cx, ly + lh * .4, 90, 260, ["#ff5c8a", "#ffb3c9", "#c2185b", "#fff0f5"]); }
    }
    // old cho'ntak
    g.globalAlpha = 1 - fall;
    g.fillStyle = "#e9d6b8"; g.beginPath(); g.moveTo(L, T); g.lineTo(cx, cy + eh * .05); g.lineTo(L, B); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(R, T); g.lineTo(cx, cy + eh * .05); g.lineTo(R, B); g.closePath(); g.fill();
    g.fillStyle = "#f1e1c6"; g.beginPath(); g.moveTo(L, B); g.lineTo(cx, cy - eh * .02); g.lineTo(R, B); g.closePath(); g.fill();
    g.strokeStyle = "rgba(120,80,50,.18)"; g.lineWidth = 1.2; g.stroke();
    // yopiq qopqoq
    if (flapK <= .5) { g.fillStyle = "#e3cdab"; g.beginPath(); g.moveTo(L, T); g.lineTo(R, T); g.lineTo(cx, flapY); g.closePath(); g.fill(); g.stroke(); }
    g.globalAlpha = 1;
    // mum muhr
    const sr = ew * .1, sy = T + eh * .55;
    if (t < .02) {
      const pulse = 1 + Math.sin(now / 500) * .04;
      g.save(); g.translate(cx, sy); g.scale(pulse, pulse);
      g.shadowColor = "#ff2a5c"; g.shadowBlur = 25 + 12 * Math.sin(now / 500);
      const sg = g.createRadialGradient(-sr * .3, -sr * .3, 0, 0, 0, sr * 1.1); sg.addColorStop(0, "#e0344f"); sg.addColorStop(.7, "#9e0f2a"); sg.addColorStop(1, "#6d0619");
      g.fillStyle = sg; g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, rr = sr * (1 + (i % 2 ? .07 : 0)); g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.fill();
      g.shadowBlur = 0; g.fillStyle = "#7a0a20"; g.font = `${sr * 1.05}px serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("♥", 0, sr * .06);
      g.restore();
    } else {
      if (!halves.length) for (const s of [-1, 1]) halves.push({ x: cx, y: sy, vx: s * 90, vy: -120, r: 0, vr: s * 4 });
      for (const h of halves) { const dt = 1 / 60; h.vy += 900 * dt; h.x += h.vx * dt; h.y += h.vy * dt; h.r += h.vr * dt;
        g.save(); g.translate(h.x, h.y); g.rotate(h.r); g.fillStyle = "#9e0f2a"; g.beginPath(); g.arc(0, 0, sr, h.vx < 0 ? Math.PI / 2 : -Math.PI / 2, h.vx < 0 ? Math.PI * 1.5 : Math.PI / 2); g.fill(); g.restore(); }
    }
  }

  /* ========== 2) YULDUZLAR TURKUMI: yulduzlar chiziq bilan ulanib lilya shaklini chizadi ========== */
  const CON = (() => {
    const P = [], segs = [], C = [0, -.18];
    for (let k = 0; k < 6; k++) {
      const a = -Math.PI / 2 + k * Math.PI / 3 + .12, r = k % 2 ? .78 : 1;
      const tip = [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r * .86];
      const b1 = [C[0] + Math.cos(a - .42) * .2, C[1] + Math.sin(a - .42) * .2], b2 = [C[0] + Math.cos(a + .42) * .2, C[1] + Math.sin(a + .42) * .2];
      const m1 = [C[0] + Math.cos(a - .2) * r * .6, C[1] + Math.sin(a - .2) * r * .52], m2 = [C[0] + Math.cos(a + .2) * r * .6, C[1] + Math.sin(a + .2) * r * .52];
      segs.push([b1, m1], [m1, tip], [tip, m2], [m2, b2]);
    }
    segs.push([C, [.04, .5]], [[.04, .5], [-.02, 1.15]], [[.0, .8], [.36, .6]], [[.36, .6], [.12, .92]]);
    for (const [a, b] of segs) for (const p of [a, b]) if (!P.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < .01)) P.push(p);
    return { segs, P };
  })();
  function constellation(now, t) {
    g.fillStyle = "#020208"; g.fillRect(0, 0, W, H);
    const neb = g.createRadialGradient(W * .5, H * .42, 0, W * .5, H * .42, Math.max(W, H) * .6);
    neb.addColorStop(0, "rgba(90,30,90,.35)"); neb.addColorStop(.5, "rgba(30,15,60,.25)"); neb.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = neb; g.fillRect(0, 0, W, H);
    const pull = ei((t - 2.9) / 1.3);
    starfield(now, 1, pull * .9);
    const S = Math.min(W * .42, H * .26) * (1 + ez((t - 2.8) / 1.4) * .18), cx = W / 2, cy = H * .44, rot = ez((t - 2.8) / 1.5) * .25;
    const M = p => { const x = p[0] * S, y = p[1] * S, c = Math.cos(rot), s = Math.sin(rot); return [cx + x * c - y * s, cy + x * s + y * c]; };
    if (t < 0) glowText("Osmonga qara...", cx, H * .14, Math.min(54, W * .12), "#eef0ff", "#7c8cff");
    const prog = t < 0 ? 0 : eo(t / 2.7) * CON.segs.length, bright = ez((t - 2.7) / .8);
    g.save(); g.lineCap = "round";
    CON.segs.forEach(([a, b], i) => { const k = cl(prog - i); if (k <= 0) return;
      const A = M(a), Bp = M(b), E = [A[0] + (Bp[0] - A[0]) * k, A[1] + (Bp[1] - A[1]) * k];
      g.strokeStyle = `rgba(${200 + 55 * bright},${190 - 60 * bright},${255 - 60 * bright},${.55 + .45 * bright})`;
      g.shadowColor = bright > .1 ? "#ff6fa0" : "#8fa0ff"; g.shadowBlur = 8 + 14 * bright; g.lineWidth = 1.4 + bright * 1.6;
      g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(E[0], E[1]); g.stroke(); });
    g.restore();
    CON.P.forEach((p, i) => { const [x, y] = M(p);
      const lit = t < 0 ? (i % 3 === 0 ? .5 : 0) : cl((prog - (i / CON.P.length) * CON.segs.length) * 1.2);
      if (lit <= 0) return; const r = 1.6 + 1.8 * lit + bright * 1.5 + Math.sin(now / 300 + i) * .5;
      const sg = g.createRadialGradient(x, y, 0, x, y, r * 5); sg.addColorStop(0, "rgba(255,255,255,1)"); sg.addColorStop(.3, `rgba(255,${200 - bright * 80},${230},.6)`); sg.addColorStop(1, "rgba(0,0,0,0)");
      g.globalAlpha = lit; g.fillStyle = sg; g.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); g.globalAlpha = 1; });
    if (t > 3.7 && !constellation.b) { constellation.b = 1; burst(cx, cy, 110, 300, ["#ffffff", "#ffc2dc", "#ff5c8a", "#b9c2ff"]); }
  }

  /* ========== 3) YURAK URISHI: EKG chizig'i, oxirida yurak shaklini chizadi ========== */
  function beatsAt(tau) {                                   // EKG signali (soniya -> amplituda)
    const per = tau < 0 ? .86 : BEAT, ph = ((tau % per) + per) % per;
    const gs = (c, w, a) => a * Math.exp(-Math.pow((ph - c) / w, 2));
    return gs(.08, .025, .12) + gs(.17, .008, -.18) + gs(.19, .01, 1) + gs(.215, .01, -.35) + gs(.36, .045, .22);
  }
  function ekg(now, t) {
    g.fillStyle = "#030103"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(255,60,120,.07)"; g.lineWidth = 1;
    for (let x = 0; x < W; x += 28) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y < H; y += 28) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const cy = H * .47, amp = Math.min(H * .16, 120), WIN = 2.6, HT = 2.85;
    const nowS = t < 0 ? now / 1000 : t, stopAt = Math.min(nowS, t < 0 ? 1e9 : HT);
    const head = W * .62, hk = t < 0 ? 0 : ez((t - HT) / .9);
    g.save(); g.lineJoin = "round"; g.shadowColor = "#ff3d7f"; g.shadowBlur = 14; g.strokeStyle = "#ff7aa6"; g.lineWidth = 2.6;
    g.globalAlpha = 1 - ez((t - 3.6) / .4) * (t < 0 ? 0 : 1);
    g.beginPath();
    for (let i = 0; i <= 260; i++) { const tau = stopAt - WIN + WIN * i / 260, x = head - (stopAt - tau) / WIN * head;
      const v = t < 0 ? beatsAt(tau) : (tau < 0 ? beatsAt(tau - 1) : beatsAt(tau)); i ? g.lineTo(x, cy - v * amp) : g.moveTo(x, cy - v * amp); }
    // yurak shakli: chiziq davomidan chiziladi
    if (hk > 0) { const hs = Math.min(W, H) * .016, hx = W * .5, hy = cy - amp * .2, n = Math.floor(hk * 120);
      g.lineTo(hx + hs * 0, hy - hs * 5);
      for (let i = 0; i <= n; i++) { const a = i / 120 * TAU; const x = 16 * Math.pow(Math.sin(a), 3), y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
        g.lineTo(hx + x * hs, hy - y * hs); }
      if (hk >= 1) g.lineTo(W, cy); }
    g.stroke();
    if (t > 3.6) { const k = ez((t - 3.6) / .45), hs = Math.min(W, H) * .016 * (1 + Math.sin((t - 3.6) * 14) * .06 + k * .1), hx = W * .5, hy = cy - amp * .2;
      g.globalAlpha = k; g.fillStyle = "#ff3d7f"; g.shadowBlur = 40; g.beginPath();
      for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU; g.lineTo(hx + 16 * Math.pow(Math.sin(a), 3) * hs, hy - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * hs); }
      g.fill(); if (t > 4.0 && !ekg.b) { ekg.b = 1; burst(hx, hy, 120, 320, ["#ff3d7f", "#ff9ec0", "#ffffff", "#c2185b"]); } }
    g.restore();
    // yozish nuqtasi
    if (t < HT) { const v = beatsAt(stopAt); g.fillStyle = "#fff"; g.shadowColor = "#ff3d7f"; g.shadowBlur = 18; g.beginPath(); g.arc(head, cy - v * amp, 3.5, 0, TAU); g.fill(); g.shadowBlur = 0; }
    // ko'rsatkich
    const bpm = t < 0 ? 70 : Math.round(70 + 42 * ez(t / 2.4));
    g.font = "600 15px ui-monospace,Menlo,Consolas,monospace"; g.fillStyle = "#ff7aa6"; g.textAlign = "left";
    g.fillText("♥ " + (t > HT ? "∞" : bpm) + " BPM", 22, Math.max(40, H * .07));
    g.fillStyle = "rgba(255,122,166,.5)"; g.fillText("ECG · II", 22, Math.max(62, H * .07 + 22));
    if (t < 0) glowText("Yuragimni eshit...", W / 2, H * .22, Math.min(54, W * .12));
  }

  /* ========== 4) URUG': yerga tushadi, ildiz otadi, unib chiqib g'unchaga aylanadi ========== */
  const ROOTS = (() => { const r = []; (function br(x, y, a, len, d) { if (d > 4) return; const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    r.push([x, y, x2, y2, d]); br(x2, y2, a + .35 + Math.random() * .3, len * .7, d + 1); br(x2, y2, a - .35 - Math.random() * .3, len * .66, d + 1); })(0, 0, Math.PI / 2, 38, 0); return r; })();
  function seed(now, t) {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#07040c"); bg.addColorStop(.7, "#120814"); bg.addColorStop(1, "#050203");
    g.fillStyle = bg; g.fillRect(0, 0, W, H); starfield(now, .55);
    const zoom = 1 + ei((t - 3.4) / 1.0) * 2.6, gy = H * .74, sx = W / 2;
    const stemH = H * .36 * eo((t - 1.3) / 2.0), budY = gy - stemH;
    g.save(); g.translate(sx, budY); g.scale(zoom, zoom); g.translate(-sx, -budY);
    // tuproq
    const sg = g.createLinearGradient(0, gy - 10, 0, H); sg.addColorStop(0, "#3b2216"); sg.addColorStop(1, "#140904");
    g.fillStyle = sg; g.beginPath(); g.moveTo(0, gy + 18); for (let x = 0; x <= W; x += 20) g.lineTo(x, gy + Math.sin(x * .03) * 5 + (Math.abs(x - sx) < W * .2 ? -8 * Math.cos((x - sx) / (W * .2) * Math.PI / 2) : 0));
    g.lineTo(W, H); g.lineTo(0, H); g.fill();
    // tuproq ichidagi nur
    const glow = ez((t - .6) / .6) * (1 - ez((t - 3.2) / .8) * .3);
    if (glow > 0) { const r = g.createRadialGradient(sx, gy, 0, sx, gy, 160); r.addColorStop(0, `rgba(255,190,120,${.45 * glow})`); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(sx - 160, gy - 160, 320, 320); }
    // ildizlar
    const rk = eo((t - .7) / 1.2) * 5;
    g.strokeStyle = "rgba(255,200,150,.75)"; g.shadowColor = "#ffb070"; g.shadowBlur = 8;
    for (const [x1, y1, x2, y2, d] of ROOTS) { const k = cl(rk - d); if (k <= 0) continue; g.lineWidth = 2.2 - d * .35;
      g.beginPath(); g.moveTo(sx + x1, gy + 4 + y1); g.lineTo(sx + x1 + (x2 - x1) * k, gy + 4 + y1 + (y2 - y1) * k); g.stroke(); }
    g.shadowBlur = 0;
    // poya
    if (stemH > 1) {
      const P = u => [sx + Math.sin(u * 3.2) * 18 * u, gy - u * stemH];
      g.strokeStyle = "#5fae3a"; g.lineWidth = 5; g.lineCap = "round"; g.shadowColor = "#7dff9a"; g.shadowBlur = 10;
      g.beginPath(); for (let i = 0; i <= 40; i++) { const p = P(i / 40); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); g.shadowBlur = 0;
      for (const [u, side, at] of [[.35, -1, 2.0], [.58, 1, 2.4]]) { const k = eo((t - at) / .8); if (k <= 0) continue; const [lx, ly] = P(u);
        g.save(); g.translate(lx, ly); g.rotate(side * (1.05 - .25 * k) - Math.PI / 2 * 0); g.scale(k, k);
        const lg = g.createLinearGradient(0, 0, side * 60, -30); lg.addColorStop(0, "#3f8a26"); lg.addColorStop(1, "#8fd65a"); g.fillStyle = lg;
        g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(side * 30, -34, side * 70, -26); g.quadraticCurveTo(side * 34, 6, 0, 0); g.fill(); g.restore(); }
      // g'uncha
      const bk = eo((t - 2.6) / .9);
      if (bk > 0) { const [bx, by] = P(1), s = 1 + Math.sin(now / 180) * .03 * bk;
        const bg2 = g.createRadialGradient(bx, by - 18, 0, bx, by - 18, 90 * bk); bg2.addColorStop(0, `rgba(255,120,170,${.5 * bk})`); bg2.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = bg2; g.fillRect(bx - 100, by - 120, 200, 200);
        g.save(); g.translate(bx, by); g.scale(bk * s, bk * s);
        const bd = g.createLinearGradient(0, 0, 0, -44); bd.addColorStop(0, "#6fae3a"); bd.addColorStop(.45, "#e07aa0"); bd.addColorStop(1, "#ffd0e0");
        g.fillStyle = bd; g.beginPath(); g.moveTo(0, 2); g.bezierCurveTo(-17, -8, -12, -36, 0, -48); g.bezierCurveTo(12, -36, 17, -8, 0, 2); g.fill(); g.restore(); }
    }
    // urug'
    const drop = eo(t / .6), fy = t < 0 ? gy - 150 + Math.sin(now / 600) * 10 : gy - 150 + drop * 146;
    if (t < 1.5) { const a = t < 0 ? 1 : 1 - ez((t - 1.0) / .5);
      g.globalAlpha = a; const r = g.createRadialGradient(sx, fy, 0, sx, fy, 40); r.addColorStop(0, "rgba(255,220,140,.6)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(sx - 40, fy - 40, 80, 80);
      g.fillStyle = "#e8b25a"; g.beginPath(); g.ellipse(sx, fy, 7, 11, t < 0 ? Math.sin(now / 700) * .4 : 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
    if (t > .6 && !seed.b) { seed.b = 1; burst(sx, gy, 30, 120, ["#6b4a33", "#8a6446", "#4a2e1d"]); }
    g.restore();
    if (t < 0) glowText("Bir urug' ekaman...", W / 2, H * .2, Math.min(54, W * .12), "#fff3e0", "#ffb070");
  }

  const DRAW = { 1: letter, 2: constellation, 3: ekg, 4: seed }[IV] || letter;
  let last = performance.now();
  (function loop(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const t = t0 < 0 ? -1 : (now - t0) / 1000;
    g.globalAlpha = 1; g.shadowBlur = 0;
    DRAW(now, t); drawParts(dt); if (t >= 0) flash(t); else hint(now);
    if (!fired || t < FIN + 1.5) requestAnimationFrame(loop);
  })(last);

  function finale() {
    fired = true;
    if (!window.startBloom) { lay.style.cursor = "default"; return; }
    if (AC) impact();
    window.startBloom(); document.getElementById("title").classList.add("on");
    lay.style.opacity = 0; setTimeout(() => lay.remove(), 1500);
  }
  lay.addEventListener("click", () => {
    if (t0 >= 0) return; started = true;
    try { initAudio(); AC.resume(); } catch (e) {}
    if (musicGain) music.play().then(() => music.pause()).catch(() => {});
    else { music.muted = true; music.play().then(() => { music.pause(); music.muted = false; }).catch(() => {}); }
    mute.style.display = "flex";
    if (AC) {
      actionStart(FIN);
      const t = AC.currentTime;
      if (IV === 3) for (let b = t + BEAT * .35, i = 0; b < t + 2.85; b += BEAT, i++) tone(b, NOTE(84), { peak: .05, dec: .12, echo: .25 });
      if (IV === 1) { air(t, .15, 3000, .12, .08); air(t + .35, .8, 900, .05, .6, "bandpass"); air(t + 1.0, 1.0, 1500, .04, .9, "bandpass"); }
      if (IV === 4) heart(t + .6, .5);
    }
    t0 = performance.now();
    setTimeout(() => startMusic(1.4), (FIN - 1.5) * 1000);
    setTimeout(finale, FIN * 1000);
  });
})();
