/* A small spider that hangs from a thread and climbs away from the pointer. */
(function () {
  if (window.__spider || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.__spider = true;

  var COLOR = "#6b6b76";   // visible on light and dark pages
  var RIGHT = 48;          // distance from the right edge, px
  var DROP = 180;          // how far down it hangs, px

  var box = document.createElement("div");
  box.setAttribute("aria-hidden", "true");
  box.style.cssText = "position:fixed;top:0;right:" + (RIGHT - 20) +
    "px;width:40px;pointer-events:none;z-index:9999;transform-origin:50% 0";

  var thread = document.createElement("div");
  thread.style.cssText = "width:1px;height:0;margin:0 auto;background:" + COLOR;

  var legs = "";
  [[-9, -10], [-3, -13], [3, -12], [9, -8]].forEach(function (l) {
    var y = 20 + l[0] / 3;
    legs += "M17 " + y + "Q8 " + (y + l[1]) + " 3 " + (20 + l[0] * 1.5);
    legs += "M23 " + y + "Q32 " + (y + l[1]) + " 37 " + (20 + l[0] * 1.5);
  });

  box.appendChild(thread);
  box.insertAdjacentHTML("beforeend",
    '<svg width="40" height="40" viewBox="0 0 40 40" style="display:block;margin-top:-10px;overflow:visible">' +
    '<path d="' + legs + '" fill="none" stroke="' + COLOR + '" stroke-width="1.6" stroke-linecap="round"/>' +
    '<ellipse cx="20" cy="17" rx="7" ry="8" fill="' + COLOR + '"/>' +
    '<circle cx="20" cy="27" r="4.5" fill="' + COLOR + '"/>' +
    '<circle cx="18.3" cy="28.5" r="1.1" fill="#fff"/><circle cx="21.7" cy="28.5" r="1.1" fill="#fff"/>' +
    '</svg>');
  document.body.appendChild(box);

  var length = 0, mx = -999, my = -999, scaredUntil = 0, last = 0;

  addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; });
  addEventListener("pointerdown", function (e) { mx = e.clientX; my = e.clientY; });

  function frame(t) {
    var dt = Math.min((t - last) / 1000, 0.05);
    last = t;
    var x = document.documentElement.clientWidth - RIGHT;
    if (Math.hypot(mx - x, my - (length + 10)) < 70) scaredUntil = t + 2500;

    var target = t < scaredUntil ? 20 : DROP;
    length += (target - length) * Math.min(1, dt * (target < length ? 8 : 1.2));
    thread.style.height = length + "px";
    box.style.transform = "rotate(" + Math.sin(t / 900) * 4 + "deg)";
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();