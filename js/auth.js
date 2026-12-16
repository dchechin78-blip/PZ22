window.ALOG = window.ALOG || {};

window.ALOG.auth = (() => {
  const { $, $$, showToast } = window.ALOG.utils;
  const { state, saveUser } = window.ALOG.state;

  const updateAuthUI = () => {
    const guest = $('#guestActions');
    const prof = $('#profileBtn');
    if (!guest || !prof) return;
    if (state.user) {
      guest.classList.add('hidden');
      prof.classList.remove('hidden');
      $('#headerAvatar').innerHTML = window.ALOG.AVATARS[state.user.avatar] || '';
      $('#headerUsername').textContent = state.user.name;
    } else {
      guest.classList.remove('hidden');
      prof.classList.add('hidden');
    }
  };

  const loginUser = (name, email, avatar = 0) => {
    // Восстанавливаем покупки по email — переживают выход/вход
    const purchased = window.ALOG.state.loadPurchases(email);
    state.user = { name, email, avatar, purchased };
    saveUser();
    updateAuthUI();
  };

  const logoutUser = () => {
    state.user = null;
    saveUser();
    updateAuthUI();
    window.ALOG.ui.closeModal('profile');
    showToast('вы вышли из аккаунта');
  };

  // === Статистика профиля ===
  const renderStats = () => {
    const profile = $('.profile');
    if (!profile) return;

    let statsEl = profile.querySelector('.profile__stats');
    if (!statsEl) {
      statsEl = document.createElement('div');
      statsEl.className = 'profile__stats';
      const section = profile.querySelector('.profile__section');
      profile.insertBefore(statsEl, section);
    }

    const purchasedIds = state.user.purchased || [];
    const purchasedGames = window.ALOG.GAMES.filter((g) => purchasedIds.includes(g.id));
    const totalSpent = purchasedGames.reduce((sum, g) => sum + g.price, 0);
    const reviewCount = state.userReviews.filter((r) => r.userEmail === state.user.email).length;
    const favCount = state.favorites.size;
    const formatPrice = window.ALOG.utils.formatPrice;

    statsEl.innerHTML = `
      <div class="profile-stat${purchasedGames.length === 0 ? ' profile-stat--empty' : ''}">
        <div class="profile-stat__value">${purchasedGames.length}</div>
        <div class="profile-stat__label">куплено</div>
      </div>
      <div class="profile-stat${totalSpent === 0 ? ' profile-stat--empty' : ''}">
        <div class="profile-stat__value profile-stat__value--money">${formatPrice(totalSpent)}</div>
        <div class="profile-stat__label">потрачено</div>
      </div>
      <div class="profile-stat${reviewCount === 0 ? ' profile-stat--empty' : ''}">
        <div class="profile-stat__value">${reviewCount}</div>
        <div class="profile-stat__label">отзывов</div>
      </div>
      <div class="profile-stat${favCount === 0 ? ' profile-stat--empty' : ''}">
        <div class="profile-stat__value">${favCount}</div>
        <div class="profile-stat__label">в избранном</div>
      </div>
    `;
  };

  const renderProfile = () => {
    if (!state.user) return;
    $('#profileName').textContent = state.user.name;
    $('#profileEmail').textContent = state.user.email;
    $('#profileAvatar').innerHTML = window.ALOG.AVATARS[state.user.avatar] || '';
    state.pendingAvatar = state.user.avatar;

    renderStats();

    $('#avatarsGrid').innerHTML = window.ALOG.AVATARS.map((svg, i) => `
      <button class="avatar-opt${i === state.pendingAvatar ? ' avatar-opt--selected' : ''}"
              data-action="pick-avatar" data-avatar="${i}"
              aria-label="аватар ${i + 1}">
        ${svg}
      </button>
    `).join('');
  };

  const pickAvatar = (index) => {
    state.pendingAvatar = index;
    $$('.avatar-opt').forEach((btn, i) => {
      btn.classList.toggle('avatar-opt--selected', i === index);
    });
  };

  const saveAvatar = () => {
    if (!state.user) return;
    state.user.avatar = state.pendingAvatar;
    saveUser();
    $('#profileAvatar').innerHTML = window.ALOG.AVATARS[state.user.avatar] || '';
    $('#headerAvatar').innerHTML = window.ALOG.AVATARS[state.user.avatar] || '';
    showToast('аватарка сохранена ✓');
  };

  const setErr = (form, name, msg) => {
    const input = form.querySelector(`[name="${name}"]`);
    const err = form.querySelector(`[data-error="${name}"]`);
    if (input) input.classList.toggle('is-invalid', !!msg);
    if (err) err.textContent = msg || '';
  };

  const clearErrs = (form) => {
    $$('.form__error', form).forEach((e) => (e.textContent = ''));
    $$('input, textarea', form).forEach((i) => i.classList.remove('is-invalid'));
  };

  const validateLogin = (form) => {
    clearErrs(form);
    let ok = true;
    const email = form.email.value.trim();
    const pass = form.password.value;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr(form, 'email', 'похоже, это не email'); ok = false; }
    if (pass.length < 6) { setErr(form, 'password', 'минимум 6 символов'); ok = false; }
    return ok;
  };

  const validateRegister = (form) => {
    clearErrs(form);
    let ok = true;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const p1 = form.password.value;
    const p2 = form.password2.value;
    if (name.length < 3) { setErr(form, 'name', 'минимум 3 символа'); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr(form, 'email', 'похоже, это не email'); ok = false; }
    if (p1.length < 6) { setErr(form, 'password', 'минимум 6 символов'); ok = false; }
    if (p1 !== p2) { setErr(form, 'password2', 'пароли не совпали'); ok = false; }
    if (!form.agree.checked) { setErr(form, 'agree', 'нужно согласиться'); ok = false; }
    return ok;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!validateLogin(e.target)) return;
    const email = e.target.email.value;
    const name = email.split('@')[0];
    loginUser(name, email, 0);
    showToast(`с возвращением, ${name}!`);
    window.ALOG.ui.closeModal('login');
    e.target.reset();
    clearErrs(e.target);
    if ($('#cartDrawer').classList.contains('cart--active')) {
      window.ALOG.cart.render();
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!validateRegister(e.target)) return;
    const name = e.target.name.value;
    const email = e.target.email.value;
    loginUser(name, email, Math.floor(Math.random() * window.ALOG.AVATARS.length));
    showToast(`аккаунт «${name}» создан! 🎉`);
    window.ALOG.ui.closeModal('register');
    e.target.reset();
    clearErrs(e.target);
    if ($('#cartDrawer').classList.contains('cart--active')) {
      window.ALOG.cart.render();
    }
  };

  return {
    updateAuthUI, logoutUser, renderProfile, pickAvatar, saveAvatar,
    handleLogin, handleRegister, clearErrs, setErr,
  };
})();