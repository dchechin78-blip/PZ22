window.ALOG = window.ALOG || {};

(() => {
  const { $, $$, debounce } = window.ALOG.utils;
  const { state } = window.ALOG.state;

  // === Контент для информационной модалки (футер) ===
  const INFO_CONTENT = {
    free: {
      title: 'бесплатные игры',
      subtitle: 'раздел в разработке',
      body: `
        <p>Мы регулярно раздаём ключи к бесплатным играм и промо-версиям.</p>
        <p>Сейчас активных раздач нет — заглядывай позже, или подпишись на уведомления в профиле.</p>
      `,
    },
    preorder: {
      title: 'предзаказы',
      subtitle: 'забронируй игру заранее',
      body: `
        <p>Предзаказ фиксирует цену и даёт доступ к игре в день релиза.</p>
        <p>Сейчас для предзаказа доступна <strong>GTA VI</strong> — релиз в 2026 году.</p>
      `,
    },
    how: {
      title: 'как купить',
      subtitle: 'три шага до игры',
      body: `
        <ul>
          <li>найди игру в каталоге и нажми «в корзину»;</li>
          <li>войди в аккаунт и оформи заказ;</li>
          <li>ключ придёт на почту в течение минуты.</li>
        </ul>
        <p>После получения ключа активируй его в Steam / Epic Games.</p>
      `,
    },
    payment: {
      title: 'оплата',
      subtitle: 'безопасно и без комиссий',
      body: `
        <p>Принимаем банковские карты, электронные кошельки и СБП.</p>
        <p>Платежи проходят через защищённый шлюз (PCI DSS), данные карты мы не храним.</p>
        <p>Никаких скрытых комиссий — цена в корзине финальная.</p>
      `,
    },
    refund: {
      title: 'возврат',
      subtitle: 'если что-то пошло не так',
      body: `
        <p>Если ключ не активировался или оказался нерабочим — вернём деньги в течение 24 часов.</p>
        <p>Если игра уже активирована, возврат возможен только по правилам платформы (Steam / Epic).</p>
        <p>Напиши нам на <a href="mailto:support@alog.example">support@alog.example</a>.</p>
      `,
    },
    faq: {
      title: 'faq',
      subtitle: 'частые вопросы',
      body: `
        <p><strong>Ключ не пришёл?</strong> Проверь спам и папку «промоакции».</p>
        <p><strong>Можно оплатить без регистрации?</strong> Нет, для оформления заказа нужен аккаунт.</p>
        <p><strong>Как оставить отзыв?</strong> Отзыв доступен после покупки игры в твоём аккаунте.</p>
      `,
    },
    about: {
      title: 'о нас',
      subtitle: 'ALOG — с 2019 года',
      body: `
        <p>ALOG — небольшой магазин цифровых игр для PC и консолей.</p>
        <p>Мы продаём официальные ключи, не накручиваем отзывы и не прячем комиссии.</p>
      `,
    },
    contacts: {
      title: 'контакты',
      subtitle: 'мы на связи',
      body: `
        <p>Почта поддержки: <a href="mailto:support@alog.example">support@alog.example</a></p>
        <p>Telegram: <a href="#">@alog_support</a></p>
        <p>Отвечаем в течение рабочего дня, обычно быстрее.</p>
      `,
    },
    jobs: {
      title: 'вакансии',
      subtitle: 'открытых позиций нет',
      body: `
        <p>Сейчас мы никого не ищем, но если ты очень хочешь к нам — напиши на <a href="mailto:jobs@alog.example">jobs@alog.example</a>.</p>
      `,
    },
    partners: {
      title: 'партнёрам',
      subtitle: 'издателям и площадкам',
      body: `
        <p>Работаем с издателями и дистрибьюторами напрямую.</p>
        <p>По вопросам сотрудничества: <a href="mailto:partners@alog.example">partners@alog.example</a>.</p>
      `,
    },
    privacy: {
      title: 'политика конфиденциальности',
      subtitle: 'коротко и по делу',
      body: `
        <p>Мы храним только email, ник и аватар — то, что нужно для работы аккаунта.</p>
        <p>Данные банковских карт обрабатывает платёжный шлюз, мы их не видим и не храним.</p>
        <p>История покупок и отзывов хранится локально в твоём браузере.</p>
      `,
    },
    terms: {
      title: 'условия использования',
      subtitle: 'правила магазина',
      body: `
        <p>Ключи продаются для личного использования. Перепродажа запрещена.</p>
        <p>Возврат — по правилам, описанным в разделе «возврат».</p>
        <p>Аккаунт нельзя передавать третьим лицам.</p>
      `,
    },
    default: {
      title: 'информация',
      subtitle: '',
      body: `<p>Раздел в разработке.</p>`,
    },
  };

  const showInfo = (key) => {
    const c = INFO_CONTENT[key] || INFO_CONTENT.default;
    $('#infoTitle').textContent = c.title;
    $('#infoSubtitle').textContent = c.subtitle || '';
    $('#infoBody').innerHTML = c.body;
    window.ALOG.ui.openModal('info');
  };

  const initSnow = () => {
    const snow = $('#snow');
    let html = '';
    for (let i = 0; i < 45; i++) {
      const size = Math.random() * 2.5 + 1.5;
      const left = Math.random() * 100;
      const delay = Math.random() * 12;
      const duration = Math.random() * 12 + 10;
      const opacity = Math.random() * 0.5 + 0.25;
      html += `<span style="left:${left}%;width:${size}px;height:${size}px;animation-delay:-${delay}s;animation-duration:${duration}s;opacity:${opacity}"></span>`;
    }
    snow.innerHTML = html;
  };

  const bindEvents = () => {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (btn) {
        const action = btn.dataset.action;
        const id = btn.dataset.id ? Number(btn.dataset.id) : null;

        if (action === 'open-login') window.ALOG.ui.openModal('login');
        if (action === 'open-register') window.ALOG.ui.openModal('register');
        if (action === 'open-profile') window.ALOG.ui.openModal('profile');
        if (action === 'open-cart') window.ALOG.cart.open();
        if (action === 'logout') window.ALOG.auth.logoutUser();
        if (action === 'scroll-catalog') $('#catalog').scrollIntoView({ behavior: 'smooth' });
        if (action === 'add-to-cart') window.ALOG.cart.add(id);
        if (action === 'remove-cart') window.ALOG.cart.remove(id);
        if (action === 'toggle-fav') window.ALOG.ui.toggleFav(id);
        if (action === 'checkout-single') window.ALOG.cart.buySingle(id);
        if (action === 'back') location.hash = '';
        if (action === 'pick-avatar') window.ALOG.auth.pickAvatar(Number(btn.dataset.avatar));
        if (action === 'open-review') window.ALOG.reviews.openReviewModal(id);
        if (action === 'reset-filters') {
          state.filter = 'all'; state.search = ''; state.sort = 'popular';
          $('#searchInput').value = ''; $('#sortSelect').value = 'popular';
          $$('.nav__link').forEach((l) => l.classList.remove('nav__link--active'));
          $('.nav__link[data-filter="all"]').classList.add('nav__link--active');
          window.ALOG.ui.updateHero('all');
          window.ALOG.ui.renderGames();
        }
        return;
      }

      const close = e.target.closest('[data-close]');
      if (close) { window.ALOG.ui.closeModal(close.dataset.close); return; }

      // Информационные ссылки из футера (модалка с текстом)
      const info = e.target.closest('[data-info]');
      if (info) {
        e.preventDefault();
        showInfo(info.dataset.info);
        return;
      }

      const sw = e.target.closest('[data-switch]');
      if (sw) {
        if (sw.dataset.switch === 'login') window.ALOG.ui.switchModal('register', 'login');
        if (sw.dataset.switch === 'register') window.ALOG.ui.switchModal('login', 'register');
        return;
      }

      const filter = e.target.closest('[data-filter]');
      if (filter) {
        e.preventDefault();
        window.ALOG.ui.applyFilter(filter.dataset.filter);
        // если клик из футера — плавно поднимаем к каталогу
        if (filter.closest('.footer')) {
          setTimeout(() => $('#catalog').scrollIntoView({ behavior: 'smooth' }), 60);
        }
        return;
      }

      const card = e.target.closest('.game[data-id]');
      if (card && !e.target.closest('button')) {
        window.ALOG.router.navigate(Number(card.dataset.id));
        return;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.game[data-id]');
        if (card && !e.target.closest('button')) {
          e.preventDefault();
          window.ALOG.router.navigate(Number(card.dataset.id));
        }
      }
      if (e.key === 'Escape') window.ALOG.ui.closeAll();
    });

    $('#searchInput').addEventListener('input', debounce((e) => {
      state.search = e.target.value.trim();
      if (location.hash.startsWith('#/game/')) location.hash = '';
      window.ALOG.ui.renderGames();
    }, 200));

    $('#sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      window.ALOG.ui.renderGames();
    });

    $('#loginForm').addEventListener('submit', window.ALOG.auth.handleLogin);
    $('#registerForm').addEventListener('submit', window.ALOG.auth.handleRegister);
    $('#reviewForm').addEventListener('submit', window.ALOG.reviews.submitReview);

    $('#ratingInput').addEventListener('click', (e) => {
      const star = e.target.closest('.rating-input__star');
      if (!star) return;
      window.ALOG.reviews.setRating(Number(star.dataset.rating));
      window.ALOG.auth.setErr($('#reviewForm'), 'rating', '');
    });

    ['#loginForm', '#registerForm', '#reviewForm'].forEach((sel) => {
      const f = $(sel);
      if (!f) return;
      f.addEventListener('input', (e) => {
        if (e.target.name) window.ALOG.auth.setErr(f, e.target.name, '');
      });
    });

    $('#saveAvatarBtn').addEventListener('click', window.ALOG.auth.saveAvatar);
    $('#checkoutBtn').addEventListener('click', window.ALOG.cart.checkout);
  };

  const init = () => {
    initSnow();
    window.ALOG.ui.renderGames();
    window.ALOG.cart.render();
    window.ALOG.auth.updateAuthUI();
    window.ALOG.ageGate.init();
    window.ALOG.router.init();
    bindEvents();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();