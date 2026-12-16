window.ALOG = window.ALOG || {};

window.ALOG.ui = (() => {
  const { $, $$, formatPrice, escapeHTML, renderStars, getRatingBars } = window.ALOG.utils;
  const { state } = window.ALOG.state;

  const openModal = (name) => {
    const m = $(`#${name}Modal`);
    if (!m) return;
    m.classList.add('modal--active');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (name === 'profile') window.ALOG.auth.renderProfile();
  };

  const closeModal = (name) => {
    // Корзина живёт не в #nameModal, а в #cartDrawer — обрабатываем отдельно
    if (name === 'cart') {
      $('#cartDrawer').classList.remove('cart--active');
      $('#cartDrawer').setAttribute('aria-hidden', 'true');
      const anyModal = $$('.modal.modal--active').length > 0;
      if (!anyModal) document.body.classList.remove('no-scroll');
      return;
    }
    const m = $(`#${name}Modal`);
    if (!m) return;
    m.classList.remove('modal--active');
    m.setAttribute('aria-hidden', 'true');
    const anyActive = $$('.modal.modal--active').length > 0 || $('#cartDrawer').classList.contains('cart--active');
    if (!anyActive) document.body.classList.remove('no-scroll');
  };

  const closeAll = () => {
    $$('.modal.modal--active').forEach((m) => {
      m.classList.remove('modal--active');
      m.setAttribute('aria-hidden', 'true');
    });
    $('#cartDrawer').classList.remove('cart--active');
    $('#cartDrawer').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  const switchModal = (from, to) => {
    closeModal(from);
    setTimeout(() => openModal(to), 150);
  };

  const getVisibleGames = () => {
    let list = [...window.ALOG.GAMES];

    if (state.filter === 'sale') list = list.filter((g) => g.oldPrice);
    else if (state.filter === 'new') list = list.filter((g) => g.badge === 'new');
    else if (state.filter === 'kids') list = list.filter((g) => g.ageRating <= 6);
    else if (state.filter === 'teen') list = list.filter((g) => g.ageRating >= 7 && g.ageRating <= 12);
    else if (state.filter === 'mature') list = list.filter((g) => g.ageRating >= 13 && g.ageRating <= 16);
    else if (state.filter === 'adult') list = list.filter((g) => g.ageRating === 18);

    if (state.search) {
      const q = state.search.toLowerCase();
      list = list.filter((g) =>
        g.title.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    const sorters = {
      popular:      (a, b) => b.reviews - a.reviews,
      'price-asc':  (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      rating:       (a, b) => b.rating - a.rating,
      new:          (a, b) => b.createdAt - a.createdAt,
    };
    list.sort(sorters[state.sort] || sorters.popular);
    return list;
  };

  const renderGames = () => {
    const list = getVisibleGames();
    const grid = $('#gamesGrid');
    const empty = $('#emptyState');

    if (list.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');

    grid.innerHTML = list.map((g) => {
      const inCart = state.cart.some((item) => item.id === g.id);
      const inFav = state.favorites.has(g.id);
      const ageClass = g.ageRating === 18 ? ' game__age--18' : '';

      return `
        <article class="game" data-id="${g.id}" tabindex="0">
          <div class="game__cover">
            ${g.badge ? `<span class="game__badge game__badge--${g.badge}">${g.badgeText}</span>` : ''}
            <button class="game__fav${inFav ? ' game__fav--active' : ''}"
                    data-action="toggle-fav" data-id="${g.id}"
                    aria-label="${inFav ? 'убрать из избранного' : 'в избранное'}">
              ${inFav ? '♥' : '♡'}
            </button>
            <span class="game__age${ageClass}">${g.ageRating}+</span>
            ${window.ALOG.ART[g.art] || ''}
          </div>
          <div class="game__body">
            <h3 class="game__title">${escapeHTML(g.title)}</h3>
            <div class="game__meta">
              <span class="game__rating">${renderStars(g.rating)} ${g.rating.toFixed(1)}</span>
              <span>${(g.reviews / 1000).toFixed(1)}K</span>
            </div>
            <div class="game__tags">
              ${g.tags.slice(0, 2).map((t) => `<span class="game__tag">${escapeHTML(t)}</span>`).join('')}
            </div>
            <div class="game__footer">
              <div class="game__prices">
                <span class="game__price">${formatPrice(g.price)}</span>
                ${g.oldPrice ? `<span class="game__price--old">${formatPrice(g.oldPrice)}</span>` : ''}
              </div>
              <button class="game__buy${inCart ? ' game__buy--added' : ''}"
                      data-action="add-to-cart" data-id="${g.id}">
                ${inCart ? '✓ в корзине' : 'в корзину'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  };

  const renderDetail = (game) => {
    const reviews = window.ALOG.reviews.getForGame(game);
    const bars = getRatingBars(game.rating);
    const inCart = state.cart.some((x) => x.id === game.id);
    const inFav = state.favorites.has(game.id);
    const purchased = window.ALOG.cart.isPurchased(game.id);
    const reviewed = window.ALOG.reviews.hasReviewed(game.id);
    const canReview = purchased && state.user && !reviewed;

    const similar = window.ALOG.GAMES.filter((g) => g.id !== game.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);

    const detailEl = $('#detailPage');
    detailEl.innerHTML = `
      <div class="detail__hero">
        <div class="container">
          <div class="detail__hero-inner">
            <div class="detail__cover">${window.ALOG.ART[game.art] || ''}</div>
            <div>
              <button class="back-btn" data-action="back">← назад в каталог</button>
              <div class="detail__badges">
                ${game.badge ? `<span class="detail__badge detail__badge--${game.badge}">${game.badgeText}</span>` : ''}
                <span class="detail__badge detail__badge--genre">${escapeHTML(game.genre.split('/')[0].trim())}</span>
                <span class="detail__badge detail__badge--age">${game.ageRating}+</span>
              </div>
              <h1 class="detail__title">${escapeHTML(game.title)}</h1>
              <div class="detail__meta">
                <span><strong>жанр:</strong> ${escapeHTML(game.genre)}</span>
                <span><strong>разработчик:</strong> ${escapeHTML(game.developer)}</span>
                <span><strong>релиз:</strong> ${escapeHTML(game.release)}</span>
              </div>
              <div class="detail__rating-row">
                <span class="detail__rating-score">${game.rating.toFixed(1)}</span>
                ${renderStars(game.rating)}
                <span class="detail__rating-info">${game.reviews.toLocaleString('ru-RU')} отзывов</span>
              </div>
              <div class="detail__tags">
                ${game.tags.map((t) => `<span class="game__tag">${escapeHTML(t)}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="container detail__content">
        <div class="detail__main">
          <section>
            <h2 class="detail__section-title">📖 об игре</h2>
            <div class="detail__desc"><p>${escapeHTML(game.description)}</p></div>
            <div class="detail__features">
              <div class="detail__feature"><div class="detail__feature-label">платформа</div>${escapeHTML(game.platform)}</div>
              <div class="detail__feature"><div class="detail__feature-label">издатель</div>${escapeHTML(game.publisher)}</div>
              <div class="detail__feature"><div class="detail__feature-label">дата выхода</div>${escapeHTML(game.release)}</div>
              <div class="detail__feature"><div class="detail__feature-label">активация</div>Steam / Epic Games</div>
            </div>
          </section>

          <section>
            <h2 class="detail__section-title">🖼 скриншоты</h2>
            <div class="detail__screenshots">
              <div class="detail__shot">${window.ALOG.ART[game.art]}</div>
              <div class="detail__shot">${window.ALOG.ART[game.art]}</div>
              <div class="detail__shot">${window.ALOG.ART[game.art]}</div>
            </div>
          </section>

          <section>
            <h2 class="detail__section-title">⭐ отзывы игроков</h2>
            <div class="reviews">
              ${canReview ? `
                <div class="add-review">
                  <p class="add-review__text">ты купил эту игру — расскажи, как она?</p>
                  <button class="btn btn--primary" data-action="open-review" data-id="${game.id}">оставить отзыв</button>
                </div>
              ` : ''}
              ${purchased && reviewed ? `
                <div class="add-review">
                  <p class="add-review__text">спасибо за твой отзыв! 🙌</p>
                </div>
              ` : ''}

              <div class="reviews__summary">
                <div>
                  <div class="reviews__score">${game.rating.toFixed(1)}</div>
                  <div class="reviews__score-stars">${renderStars(game.rating)}</div>
                  <div class="reviews__count">${game.reviews.toLocaleString('ru-RU')} отзывов</div>
                </div>
                <div class="reviews__bars">
                  ${bars.map((p, i) => `
                    <div class="reviews__bar-row">
                      <span>${5 - i} ★</span>
                      <div class="reviews__bar"><div class="reviews__bar-fill" style="width:${p}%"></div></div>
                      <span>${p}%</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="reviews__list">
                ${reviews.map((r) => window.ALOG.reviews.renderReviewHTML(r)).join('')}
              </div>
            </div>
          </section>
        </div>

        <aside class="detail__sidebar">
          <div class="buy-box">
            <div class="buy-box__price-row">
              <span class="buy-box__price">${formatPrice(game.price)}</span>
              ${game.oldPrice ? `<span class="buy-box__old">${formatPrice(game.oldPrice)}</span>` : ''}
            </div>
            ${game.oldPrice ? `<span class="buy-box__discount">−${Math.round((1 - game.price / game.oldPrice) * 100)}%</span>` : ''}

            <div class="buy-box__actions">
              <button class="btn btn--primary btn--full btn--lg" data-action="checkout-single" data-id="${game.id}">
                🎁 купить сейчас
              </button>
              <button class="btn ${inCart ? 'btn--outline' : 'btn--primary'} btn--full" data-action="add-to-cart" data-id="${game.id}">
                ${inCart ? '✓ уже в корзине' : '🛒 в корзину'}
              </button>
              <button class="btn btn--ghost btn--full" data-action="toggle-fav" data-id="${game.id}">
                ${inFav ? '♥ в избранном' : '♡ в избранное'}
              </button>
            </div>

            <div class="buy-box__info">
              <div class="buy-box__info-row"><span class="buy-box__info-label">платформа</span><span class="buy-box__info-value">${escapeHTML(game.platform)}</span></div>
              <div class="buy-box__info-row"><span class="buy-box__info-label">разработчик</span><span class="buy-box__info-value">${escapeHTML(game.developer)}</span></div>
              <div class="buy-box__info-row"><span class="buy-box__info-label">издатель</span><span class="buy-box__info-value">${escapeHTML(game.publisher)}</span></div>
              <div class="buy-box__info-row"><span class="buy-box__info-label">дата выхода</span><span class="buy-box__info-value">${escapeHTML(game.release)}</span></div>
              <div class="buy-box__info-row"><span class="buy-box__info-label">активация</span><span class="buy-box__info-value">Steam / Epic</span></div>
            </div>
          </div>
        </aside>
      </div>

      <div class="container similar">
        <h2 class="detail__section-title">🎮 посмотри ещё</h2>
        <div class="games">
          ${similar.map((g) => `
            <article class="game" data-id="${g.id}" tabindex="0">
              <div class="game__cover">
                ${g.badge ? `<span class="game__badge game__badge--${g.badge}">${g.badgeText}</span>` : ''}
                ${window.ALOG.ART[g.art] || ''}
              </div>
              <div class="game__body">
                <h3 class="game__title">${escapeHTML(g.title)}</h3>
                <div class="game__meta">
                  <span class="game__rating">${renderStars(g.rating)} ${g.rating.toFixed(1)}</span>
                </div>
                <div class="game__footer">
                  <div class="game__prices">
                    <span class="game__price">${formatPrice(g.price)}</span>
                    ${g.oldPrice ? `<span class="game__price--old">${formatPrice(g.oldPrice)}</span>` : ''}
                  </div>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;

    $('#mainPage').hidden = true;
    detailEl.hidden = false;
    window.scrollTo(0, 0);
  };

  const showMain = () => {
    $('#mainPage').hidden = false;
    $('#detailPage').hidden = true;
    window.scrollTo(0, 0);
  };

  const refreshDetailIfActive = () => {
    const m = location.hash.match(/^#\/game\/(\d+)$/);
    if (!m) return;
    const game = window.ALOG.GAMES.find((g) => g.id === Number(m[1]));
    if (game) renderDetail(game);
  };

  const toggleFav = (id) => {
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    window.ALOG.state.saveFavorites();
    renderGames();
    refreshDetailIfActive();
  };

  const updateHero = (filter) => {
    const data = window.ALOG.HERO_DATA[filter] || window.ALOG.HERO_DATA.all;
    const hero = $('#heroSection');
    if (!hero) return;

    hero.setAttribute('data-category', filter);
    $('#heroBadge').innerHTML = data.badge;
    $('#heroTitle').innerHTML = data.title;
    $('#heroText').textContent = data.text;
    $('#heroCard1').textContent = data.emojis[0];
    $('#heroCard2').textContent = data.emojis[1];
    $('#heroCard3').textContent = data.emojis[2];
    $('#heroScribble').innerHTML = data.scribble;

    const titles = {
      all:    'каталог <span>игр</span>',
      sale:   'всё <span>со скидкой</span>',
      new:    'новинки <span>сезона</span>',
      kids:   'игры <span>0-6+</span>',
      teen:   'игры <span>12+</span>',
      mature: 'игры <span>16+</span>',
      adult:  'игры <span>18+</span>',
    };
    const ct = $('#catalogTitle');
    if (ct && titles[filter]) ct.innerHTML = titles[filter];
  };

  const applyFilter = (filter) => {
    if (filter === 'adult') {
      window.ALOG.ageGate.showGate(() => {
        state.filter = filter;
        updateActiveNav(filter);
        updateHero(filter);
        if (location.hash) location.hash = '';
        renderGames();
        $('#catalog').scrollIntoView({ behavior: 'smooth' });
      });
      return;
    }
    state.filter = filter;
    updateActiveNav(filter);
    updateHero(filter);
    if (location.hash) location.hash = '';
    renderGames();
    if (!$(`.nav__link[data-filter="${filter}"]`)) {
      $('#catalog').scrollIntoView({ behavior: 'smooth' });
    }
  };

  const updateActiveNav = (filter) => {
    $$('.nav__link').forEach((l) => l.classList.remove('nav__link--active'));
    const active = $(`.nav__link[data-filter="${filter}"]`);
    if (active) active.classList.add('nav__link--active');
  };

  return {
    openModal, closeModal, closeAll, switchModal,
    renderGames, renderDetail, showMain, refreshDetailIfActive,
    toggleFav, applyFilter, updateHero,
  };
})();