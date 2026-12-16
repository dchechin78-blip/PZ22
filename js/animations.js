window.ALOG = window.ALOG || {};

window.ALOG.animations = (() => {
  const CLASS_MAP = {
    glitch:    'anim-glitch',
    ring:      'anim-ring',
    speed:     'anim-speed',
    sparkle:   'anim-sparkle',
    ball:      'anim-ball',
    dust:      'anim-dust',
    wolf:      'anim-wolf',
    axe:       'anim-axe',
    blocks:    'anim-blocks',
    blood:     'anim-blood',
    warp:      'anim-warp',
    shine:     'anim-shine',
    sand:      'anim-sand',
    wave:      'anim-wave',
    crosshair: 'anim-crosshair',
  };

  const play = (animType, onDone) => {
    const overlay = document.getElementById('animOverlay');
    if (!overlay) { onDone(); return; }
    const cls = CLASS_MAP[animType] || 'anim-ring';
    overlay.innerHTML = `<div class="${cls}"></div>`;
    overlay.classList.add('anim-overlay--active');
    setTimeout(() => {
      overlay.classList.remove('anim-overlay--active');
      overlay.innerHTML = '';
      if (onDone) onDone();
    }, 700);
  };

  return { play };
})();