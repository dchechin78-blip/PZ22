window.ALOG = window.ALOG || {};

window.ALOG.reviews = (() => {
  const { $, $$, escapeHTML, showToast, reviewAvatarColor, renderStars } = window.ALOG.utils;
  const { state, saveReviews } = window.ALOG.state;

  const openReviewModal = (gameId) => {
    const game = window.ALOG.GAMES.find((g) => g.id === gameId);
    if (!game) return;
    state.pendingReview = { gameId, rating: 0 };
    $('#reviewGameTitle').textContent = `игра: ${game.title}`;
    $('#ratingInput').querySelectorAll('.rating-input__star').forEach((s) => s.classList.remove('active'));
    $('#reviewText').value = '';
    window.ALOG.auth.clearErrs($('#reviewForm'));
    window.ALOG.ui.openModal('review');
  };

  const setRating = (rating) => {
    state.pendingReview.rating = rating;
    $$('.rating-input__star').forEach((s) => {
      s.classList.toggle('active', Number(s.dataset.rating) <= rating);
    });
  };

  const submitReview = (e) => {
    e.preventDefault();
    const { gameId, rating } = state.pendingReview;
    const text = $('#reviewText').value.trim();

    if (!rating) {
      window.ALOG.auth.setErr(e.target, 'rating', 'поставь оценку');
      return;
    }
    if (text.length < 10) {
      window.ALOG.auth.setErr(e.target, 'text', 'минимум 10 символов');
      return;
    }

    const review = {
      gameId,
      userEmail: state.user ? state.user.email : 'anon',
      userName: state.user ? state.user.name : 'Аноним',
      userAvatar: state.user ? state.user.avatar : -1,
      rating,
      text,
      date: 'только что',
      playtime: '0 ч',
      helpful: 0,
      isNew: true,
    };
    state.userReviews.unshift(review);
    saveReviews();
    window.ALOG.ui.closeModal('review');
    showToast('отзыв опубликован! спасибо 🙌');
    window.ALOG.ui.refreshDetailIfActive();
  };

  const hasReviewed = (gameId) => {
    if (!state.user) return false;
    return state.userReviews.some((r) => r.gameId === gameId && r.userEmail === state.user.email);
  };

  const getForGame = (game) => {
    const own = state.userReviews.filter((r) => r.gameId === game.id);
    const pool = window.ALOG.REVIEW_POOL;
    const start = (game.id * 5) % pool.length;
    const base = [
      pool[start],
      pool[(start + 7) % pool.length],
      pool[(start + 13) % pool.length],
    ].map((r) => ({ ...r, isNew: false }));
    return [...own, ...base];
  };

  const renderReviewHTML = (r) => {
    const isOwn = r.userEmail && state.user && r.userEmail === state.user.email;
    const avatarHTML = r.userAvatar !== undefined && r.userAvatar >= 0
      ? window.ALOG.AVATARS[r.userAvatar]
      : escapeHTML(r.name ? r.name[0] : (r.userName ? r.userName[0] : '?'));
    const name = r.userName || r.name;
    const avatarBg = r.userAvatar === undefined ? reviewAvatarColor(name) : 'transparent';

    return `
      <div class="review${isOwn ? ' review--own' : ''}">
        <div class="review__head">
          <div class="review__avatar" style="background:${avatarBg}">${avatarHTML}</div>
          <div>
            <div class="review__name">
              ${escapeHTML(name)}
              ${isOwn ? '<span class="review__own-badge">твой</span>' : ''}
            </div>
            <div class="review__meta">
              <span>${escapeHTML(r.date)}</span>
              <span>·</span>
              <span class="review__playtime">${escapeHTML(r.playtime || '0 ч')} в игре</span>
            </div>
          </div>
          <div class="review__stars">${renderStars(r.rating)}</div>
        </div>
        <p class="review__text">${escapeHTML(r.text)}</p>
        <div class="review__footer">
          <span class="review__helpful">👍 полезно (${r.helpful || 0})</span>
        </div>
      </div>
    `;
  };

  return {
    openReviewModal, setRating, submitReview, hasReviewed, getForGame, renderReviewHTML,
  };
})();