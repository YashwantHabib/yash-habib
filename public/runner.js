/* An original pixel robot that runs along the bottom. Click or tap it to jump. */
(function () {
  if (window.__runner || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.__runner = true;

  var SPEED = 90;     // px per second
  var SCALE = 4;      // size of one pixel block
  var JUMP = 420;     // jump strength
  var GRAVITY = 1200;
  var COLORS = { b: "#14b8a6", d: "#0f766e", w: "#ffffff", e: "#111827", y: "#fbbf24" };

  var BODY = [
    ".....y....",
    ".....d....",
    "..bbbbbb..",
    "..bwebwe..",
    "..bbbbbb..",
    "...dddd...",
    ".bbbbbbbb.",
    "...bbbb..."
  ];
  var LEGS = [
    ["..dd..dd..", ".dd....dd."],
    ["....dd....", "....ddd..."]
  ];

  var canvas = document.createElement("canvas");
  canvas.width = 10 * SCALE;
  canvas.height = 10 * SCALE;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;left:0;bottom:env(safe-area-inset-bottom,0px);z-index:9999;cursor:pointer;touch-action:manipulation";
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");

  var x = 0, height = 0, vy = 0, dir = 1, last = 0;

  canvas.addEventListener("pointerdown", function () {
    if (height === 0) vy = JUMP;
  });

  function draw(step) {
    var rows = BODY.concat(LEGS[step]);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    rows.forEach(function (row, j) {
      for (var i = 0; i < row.length; i++) {
        if (row[i] === ".") continue;
        ctx.fillStyle = COLORS[row[i]];
        ctx.fillRect(i * SCALE, j * SCALE, SCALE, SCALE);
      }
    });
  }

  function frame(t) {
    var dt = Math.min((t - last) / 1000, 0.05);
    last = t;
    var max = document.documentElement.clientWidth - canvas.width;
    x += dir * SPEED * dt;
    if (x >= max) { x = max; dir = -1; }
    if (x <= 0) { x = 0; dir = 1; }

    vy -= GRAVITY * dt;
    height = Math.max(0, height + vy * dt);
    if (height === 0) vy = 0;

    draw(height > 0 ? 0 : Math.floor(t / 150) % 2);
    canvas.style.transform = "translate(" + x + "px," + -height + "px) scaleX(" + dir + ")";
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();