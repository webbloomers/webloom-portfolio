(function () {
  var title = document.getElementById('title');
  var outline = title.querySelector('.o');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // remove the intro class after the wobble ends, so the animation
  // stops overriding the cursor-driven transform
  setTimeout(function () { title.classList.remove('intro'); }, 1700);

  if (reduce) return;   // skip the cursor effect for people who ask for less motion

  var waiting = false;
  addEventListener('pointermove', function (e) {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function () {
      waiting = false;
      var nx = e.clientX / innerWidth - 0.5;    // -0.5 (left) to 0.5 (right)
      var ny = e.clientY / innerHeight - 0.5;   // -0.5 (top) to 0.5 (bottom)
      outline.style.setProperty('--sk', (nx * -22).toFixed(1) + 'deg');
      outline.style.setProperty('--dy', (ny * 0.18).toFixed(2) + 'em');
      outline.style.setProperty('--sy', (1 + Math.abs(nx) * 0.25).toFixed(2));
    });
  });
})();