/* Retro space shooter background. It plays itself and sits behind the page. */
(function () {
  if (window.__space || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.__space = true;

  var OPACITY = 0.45;  // lower this if text gets hard to read
  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:-1;opacity:" + OPACITY;
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");

  var W, H, stars = [], rocks = [], shots = [], bits = [];
  var shipX = 0, cool = 0, spawn = 0, last = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function square(x, y, s, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), s, s); }

  function resize() {
    W = canvas.width = innerWidth;
    H = canvas.height = innerHeight;
    shipX = W / 2;
    stars = [];
    for (var i = 0; i < W * H / 9000; i++) stars.push({ x: rand(0, W), y: rand(0, H), v: rand(10, 60) });
  }

  function frame(t) {
    var dt = Math.min((t - last) / 1000, 0.05);
    last = t;
    ctx.clearRect(0, 0, W, H);

    stars.forEach(function (s) {
      s.y = (s.y + s.v * dt) % H;
      square(s.x, s.y, s.v > 40 ? 3 : 2, "#a1a1aa");
    });

    spawn -= dt;
    if (spawn <= 0) {
      rocks.push({ x: rand(30, W - 30), y: -30, r: rand(12, 24), v: rand(30, 70) });
      spawn = 1.2;
    }

    // steer toward the lowest rock above the ship
    var shipY = H - 60, target = null;
    rocks.forEach(function (k) {
      if (k.y < shipY - 80 && (!target || k.y > target.y)) target = k;
    });
    if (target) shipX += Math.max(-220 * dt, Math.min(220 * dt, target.x - shipX));

    cool -= dt;
    if (target && cool <= 0 && Math.abs(target.x - shipX) < target.r) {
      shots.push({ x: shipX, y: shipY });
      cool = 0.35;
    }

    shots.forEach(function (b) {
      b.y -= 500 * dt;
      square(b.x - 2, b.y, 4, "#fde047");
      square(b.x - 2, b.y + 6, 4, "#fde047");
    });

    rocks.forEach(function (k) {
      k.y += k.v * dt;
      ctx.strokeStyle = "#f472b6";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (var i = 0; i < 7; i++) {
        var a = i / 7 * Math.PI * 2 + k.y / 60;
        var r = i % 2 ? k.r : k.r * 0.7;
        ctx.lineTo(k.x + Math.cos(a) * r, k.y + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.stroke();

      shots.forEach(function (b) {
        if (!k.dead && !b.dead && Math.hypot(b.x - k.x, b.y - k.y) < k.r) {
          k.dead = b.dead = true;
          for (var j = 0; j < 12; j++) bits.push({ x: k.x, y: k.y, vx: rand(-90, 90), vy: rand(-90, 90), life: 0.6 });
        }
      });
    });

    bits.forEach(function (p) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
      square(p.x, p.y, 4, "#f472b6");
    });

    // ship: a blocky teal dart
    ["..#..", "..#..", ".###.", "#####", "#.#.#"].forEach(function (row, j) {
      for (var i = 0; i < 5; i++) {
        if (row[i] === "#") square(shipX - 15 + i * 6, shipY + j * 6, 6, "#2dd4bf");
      }
    });

    rocks = rocks.filter(function (k) { return !k.dead && k.y < H + 40; });
    shots = shots.filter(function (b) { return !b.dead && b.y > -10; });
    bits = bits.filter(function (p) { return p.life > 0; });
    requestAnimationFrame(frame);
  }

  addEventListener("resize", resize);
  resize();
  requestAnimationFrame(frame);
})();