// Shared Heatwave background: the same effect and settings on every page.
(function () {
  var bg = document.createElement('div');
  bg.className = 'site-bg';
  bg.setAttribute('aria-hidden', 'true');
  document.body.prepend(bg);

  Heatwave(bg, {
    colors: ['#2a1f78', '#4f6fc4', '#4a6a24', '#5fa8a2', '#c99a3e'],
    source: 'bottom',
    spacing: 1,
    spread: 1,
    heat: 1,
    speed: 1,
    mouseInteraction: true,
    clickWave: true,
    tilt: 0,
    stretch: 1,
    sharpness: 1,
    fill: 0.3,
    haze: 0.25,
    shimmer: 0,
    grain: 0.25,
    fade: 0,
    opacity: 0.55,
    intro: true,
    mouseStrength: 1
  });
})();
