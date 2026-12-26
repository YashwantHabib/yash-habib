/* A paper plane that glides across the page now and then. */
(function () {
  if (window.__plane || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.__plane = true;

  var COLOR = "#6b6b76";
  var EVERY = 20000;    // pause between flights, ms
  var SECONDS = 9;      // time to cross the screen

  var box = document.createElement("div");
  box.setAttribute("aria-hidden", "true");
  box.style.cssText = "position:fixed;left:0;top:0;pointer-events:none;z-index:9999;visibility:hidden;clip-path:none";
  box.innerHTML =
    '<svg width="44" height="32" viewBox="0 0 44 32" style="display:block" fill="none" stroke="' + COLOR +
    '" stroke-width="1.5" stroke-linejoin="round"><path d="M2 12L42 2L26 30L19 19Z"/><path d="M19 19L42 2"/></svg>';
  document.body.appendChild(box);

  function fly() {
    var w = document.documentElement.clientWidth;
    var y = innerHeight * (0.15 + Math.random() * 0.45);
    var start = 0;
    function step(t) {
      start = start || t;
      var p = (t - start) / (SECONDS * 1000);
      if (p >= 1) {
        box.style.visibility = "hidden";
        setTimeout(fly, EVERY);
        return;
      }
      var x = -50 + p * (w + 50);
      var wave = p * Math.PI * 4;
      box.style.visibility = "visible";
      box.style.transform = "translate(" + x + "px," + (y + Math.sin(wave) * 40) +
        "px) rotate(" + (Math.cos(wave) * 12) + "deg)";
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  setTimeout(fly, 3000);
})();