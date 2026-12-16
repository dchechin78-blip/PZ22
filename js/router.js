window.ALOG = window.ALOG || {};

window.ALOG.router = (() => {
  const handle = () => {
    const match = location.hash.match(/^#\/game\/(\d+)$/);
    if (match) {
      const game = window.ALOG.GAMES.find((g) => g.id === Number(match[1]));
      if (game) {
        window.ALOG.ui.renderDetail(game);
        return;
      }
    }
    window.ALOG.ui.showMain();
  };

  const navigate = (gameId) => {
    const game = window.ALOG.GAMES.find((g) => g.id === gameId);
    if (!game) return;
    window.ALOG.animations.play(game.anim, () => {
      location.hash = `#/game/${gameId}`;
    });
  };

  const init = () => {
    window.addEventListener('hashchange', handle);
    handle();
  };

  return { init, navigate };
})();