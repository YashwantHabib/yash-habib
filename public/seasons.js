/* Seasonal falling effects.
   Use: <script src="seasons.js"></script> just before </body>
   Test: add ?season=winter|spring|summer|monsoon|autumn to your page URL */
(function () {
  // Month (Jan to Dec) -> season. Edit to match your audience.
  var MONTHS = ["winter","winter","spring","spring","summer","monsoon",
                "monsoon","monsoon","monsoon","autumn","autumn","winter"];

  // count: particles on a wide screen, size: px, vy: px per second (negative rises)
  var SEASONS = {
    winter:  { count: 10, size: [2, 5],   vy: [30, 80],   sway: 30, colors: ["#ffffff", "#cfe8ff", "#a9cdf0"] },
    spring:  { count: 15,  size: [5, 10],  vy: [30, 60],   sway: 60, colors: ["#ffb7c5", "#ff8fab", "#ffd1dc"] },
    summer:  { count: 10,  size: [7, 13],  vy: [35, 70],   sway: 50, colors: ["#ff5d8f", "#ff7b00", "#9d4edd", "#e63946"] },
    autumn:  { count: 10,  size: [8, 16],  vy: [40, 80],   sway: 80, colors: ["#d9480f", "#e8890c", "#a44a1b", "#c9a227"] }
  };

  var asked = new URLSearchParams(location.search).get("season");
  var name = SEASONS.hasOwnProperty(asked) ? asked : MONTHS[new Date().getMonth()];
  var s = SEASONS[name];

  // Respect visitors who turn animations off
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var W, H, parts = [], last = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function make() {
    return {
      x: rand(0, W), y: rand(0, H),
      r: rand(s.size[0], s.size[1]),
      vy: rand(s.vy[0], s.vy[1]),
      phase: rand(0, 6.28), angle: rand(0, 6.28), spin: rand(-1.5, 1.5),
      color: s.colors[Math.floor(Math.random() * s.colors.length)]
    };
  }

  function resize() {
    var d = window.devicePixelRatio || 1;
    W = innerWidth; H = innerHeight;
    canvas.width = W * d; canvas.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var n = Math.round(s.count * Math.min(1, W / 1200 + 0.2));
    while (parts.length < n) parts.push(make());
    parts.length = n;
  }

  function draw(p) {
    var r = p.r;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = ctx.strokeStyle = p.color;
    ctx.beginPath();
    if (name === "monsoon") {            // rain streak
      ctx.lineWidth = 1.2;
      ctx.moveTo(0, 0); ctx.lineTo(-2, r); ctx.stroke();
    } else if (name === "autumn") {      // leaf with stem
      ctx.rotate(p.angle);
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(r, -r / 3, 0, r);
      ctx.quadraticCurveTo(-r, -r / 3, 0, -r);
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, -r / 2); ctx.lineTo(0, r * 1.4); ctx.stroke();
    } else if (name === "spring") {      // petal
      ctx.rotate(p.angle);
      ctx.ellipse(0, 0, r, r * 0.55, 0, 0, 6.29); ctx.fill();
    } else if (name === "summer") {      // five-petal flower
      ctx.rotate(p.angle);
      for (var i = 0; i < 5; i++) {
        ctx.rotate(Math.PI * 2 / 5);
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.55, r * 0.38, r * 0.55, 0, 0, 6.29);
        ctx.fill();
      }
      ctx.fillStyle = "#ffd60a";
      ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, 6.29); ctx.fill();
    } else {                             // snow
      ctx.arc(0, 0, r, 0, 6.29); ctx.fill();
    }
    ctx.restore();
  }

  function frame(t) {
    var dt = Math.min((t - last) / 1000, 0.05);
    last = t;
    ctx.clearRect(0, 0, W, H);
    parts.forEach(function (p) {
      p.phase += dt;
      p.angle += p.spin * dt;
      p.y += p.vy * dt;
      p.x += Math.sin(p.phase) * s.sway * dt;
      if (p.y > H + 30) { p.y = -30; p.x = rand(0, W); }
      if (p.y < -30) { p.y = H + 30; p.x = rand(0, W); }
      if (p.x > W + 30) p.x = -30;
      if (p.x < -30) p.x = W + 30;
      draw(p);
    });
    requestAnimationFrame(frame);
  }

  addEventListener("resize", resize);
  resize();
  requestAnimationFrame(frame);
})();