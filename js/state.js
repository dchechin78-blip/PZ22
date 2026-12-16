window.ALOG = window.ALOG || {};

window.ALOG.state = (() => {
  const LS_USER = 'alog_user';
  const LS_REVIEWS = 'alog_reviews';
  const LS_AGE_OK = 'alog_age_verified';
  const LS_FAV = 'alog_favorites';
  const LS_PURCHASES = 'alog_purchases';

  const loadUser = () => {
    try { const raw = localStorage.getItem(LS_USER); return raw ? JSON.parse(raw) : null; }
    catch { return null; }
  };
  const loadReviews = () => {
    try { const raw = localStorage.getItem(LS_REVIEWS); return raw ? JSON.parse(raw) : []; }
    catch { return []; }
  };
  const loadFavorites = () => {
    try { const raw = localStorage.getItem(LS_FAV); return raw ? new Set(JSON.parse(raw)) : new Set(); }
    catch { return new Set(); }
  };
  const loadPurchasesMap = () => {
    try { return JSON.parse(localStorage.getItem(LS_PURCHASES) || '{}'); }
    catch { return {}; }
  };

  const s = {
    cart: [],
    favorites: loadFavorites(),
    filter: 'all',
    search: '',
    sort: 'popular',
    user: loadUser(),
    pendingAvatar: 0,
    userReviews: loadReviews(),
    ageVerified: localStorage.getItem(LS_AGE_OK) === 'true',
    pendingReview: { gameId: null, rating: 0 },
  };

  return {
    state: s,
    saveUser() {
      if (s.user) localStorage.setItem(LS_USER, JSON.stringify(s.user));
      else localStorage.removeItem(LS_USER);
    },
    saveReviews() {
      try { localStorage.setItem(LS_REVIEWS, JSON.stringify(s.userReviews)); }
      catch (e) { console.warn('saveReviews failed', e); }
    },
    saveFavorites() {
      try { localStorage.setItem(LS_FAV, JSON.stringify([...s.favorites])); }
      catch (e) { console.warn('saveFavorites failed', e); }
    },
    saveAgeVerified(v) {
      s.ageVerified = v;
      if (v) localStorage.setItem(LS_AGE_OK, 'true');
      else localStorage.removeItem(LS_AGE_OK);
    },
    loadPurchases(email) {
      return loadPurchasesMap()[email] || [];
    },
    savePurchase(email, id) {
      const all = loadPurchasesMap();
      all[email] = all[email] || [];
      if (!all[email].includes(id)) all[email].push(id);
      try { localStorage.setItem(LS_PURCHASES, JSON.stringify(all)); }
      catch (e) { console.warn('savePurchase failed', e); }
    },
  };
})();