window.ALOG = window.ALOG || {};

window.ALOG.cart = (() => {
  const { $, formatPrice, showToast, escapeHTML } = window.ALOG.utils;
  const { state, saveUser } = window.ALOG.state;

  const render = () => {
    $('#cartCount').textContent = state.cart.length;
    const isGuest = !state.user;

    if (state.cart.length === 0) {
      $('#cartBody').innerHTML = `
        <div class="cart__empty">
          <span class="cart__empty-icon">🛒</span>
          <p>тут пусто. как в моём холодильнике</p>
          <p style="font-size:11px;margin-top:6px;color:var(--cream-dim-3)">добавь игры из каталога</p>
          ${isGuest ? `
            <div class="cart__login-cta">
              <p class="cart__login-text">войди в аккаунт — покупки и отзывы сохранятся</p>
              <button class="btn btn--primary" data-action="open-login">войти в аккаунт</button>
            </div>` : ''}
        </div>`;
      $('#cartTotal').textContent = '0 ₽';
      $('#checkoutBtn').disabled = true;
      return;
    }

    const notice = isGuest ? `
      <div class="cart__login-notice">
        <span>войди, чтобы оформить заказ</span>
        <button class="btn btn--sm btn--primary" data-action="open-login">войти</button>
      </div>` : '';

    $('#checkoutBtn').disabled = false;
    $('#cartBody').innerHTML = notice + state.cart.map((g) => `
      <div class="cart__item" data-id="${g.id}">
        <div class="cart__item-cover">${window.ALOG.ART[g.art] || ''}</div>
        <div class="cart__item-info">
          <div class="cart__item-title">${escapeHTML(g.title)}</div>
          <div class="cart__item-price">${formatPrice(g.price)}</div>
        </div>
        <button class="cart__item-remove" data-action="remove-cart" data-id="${g.id}" aria-label="удалить">×</button>
      </div>
    `).join('');
    const total = state.cart.reduce((s, g) => s + g.price, 0);
    $('#cartTotal').textContent = formatPrice(total);
  };

  const add = (id) => {
    const game = window.ALOG.GAMES.find((g) => g.id === id);
    if (!game) return;
    if (state.cart.some((g) => g.id === id)) {
      showToast('уже в корзине', 'error');
      return;
    }
    state.cart.push(game);
    render();
    window.ALOG.ui.renderGames();
    window.ALOG.ui.refreshDetailIfActive();
    showToast(`«${game.title}» в корзине`);
  };

  const remove = (id) => {
    const game = state.cart.find((g) => g.id === id);
    state.cart = state.cart.filter((g) => g.id !== id);
    render();
    window.ALOG.ui.renderGames();
    window.ALOG.ui.refreshDetailIfActive();
    if (game) showToast(`«${game.title}» удалён`);
  };

  const checkout = () => {
    if (state.cart.length === 0) return;
    if (!state.user) {
      showToast('войди в аккаунт, чтобы оформить заказ', 'error');
      window.ALOG.ui.openModal('login');
      return;
    }
    state.cart.forEach((g) => {
      window.ALOG.state.savePurchase(state.user.email, g.id);
      if (!state.user.purchased.includes(g.id)) state.user.purchased.push(g.id);
    });
    saveUser();
    showToast('заказ оформлен! проверь почту 🎮');
    state.cart = [];
    render();
    window.ALOG.ui.renderGames();
    window.ALOG.ui.refreshDetailIfActive();
    window.ALOG.ui.closeModal('cart');
  };

  const buySingle = (id) => {
    const game = window.ALOG.GAMES.find((g) => g.id === id);
    if (!game) return;
    if (!state.user) {
      showToast('войди в аккаунт, чтобы купить', 'error');
      window.ALOG.ui.openModal('login');
      return;
    }
    window.ALOG.state.savePurchase(state.user.email, id);
    if (!state.user.purchased.includes(id)) state.user.purchased.push(id);
    saveUser();
    state.cart = state.cart.filter((g) => g.id !== id);
    showToast(`заказ «${game.title}» оформлен! проверь почту 🎁`);
    render();
    window.ALOG.ui.refreshDetailIfActive();
  };

  const isPurchased = (id) => {
    if (!state.user) return false;
    return (state.user.purchased || []).includes(id);
  };

  const open = () => {
    render();
    $('#cartDrawer').classList.add('cart--active');
    $('#cartDrawer').setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  return { render, add, remove, checkout, buySingle, isPurchased, open };
})();