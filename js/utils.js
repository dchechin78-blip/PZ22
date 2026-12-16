window.ALOG = window.ALOG || {};

window.ALOG.utils = (() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const formatPrice = (n) => `${n.toLocaleString('ru-RU')} ₽`;

  const debounce = (fn, delay = 200) => {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
  };

  const escapeHTML = (str) => String(str).replace(/[&<>"']/g, (c) => (
    {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]
  ));

  const renderStars = (rating) => {
    return `<span class="stars" style="--rating:${rating}"><span class="stars__empty">★★★★★</span><span class="stars__fill">★★★★★</span></span>`;
  };

  let toastTimer;
  const showToast = (msg, type = 'success') => {
    const el = $('#toast');
    if (!el) return;
    clearTimeout(toastTimer);
    el.textContent = msg;
    el.className = `toast toast--show${type === 'error' ? ' toast--error' : ''}`;
    toastTimer = setTimeout(() => el.classList.remove('toast--show'), 2500);
  };

  const reviewAvatarColor = (name) => {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
    return `hsl(${Math.abs(h) % 360}, 45%, 35%)`;
  };

  const getRatingBars = (rating) => {
    const map = {
      5.0:[85,10,3,1,1], 4.9:[82,12,4,1,1], 4.8:[78,14,5,2,1],
      4.7:[75,16,6,2,1], 4.6:[70,18,8,3,1], 4.5:[65,20,10,3,2],
      4.4:[60,22,12,4,2], 4.2:[52,25,14,6,3], 4.1:[48,26,16,7,3],
      4.0:[45,25,18,8,4],
    };
    return map[rating] || [50,25,15,7,3];
  };

  const calcAge = (birthdate) => {
    const bd = new Date(birthdate);
    const now = new Date();
    let age = now.getFullYear() - bd.getFullYear();
    const m = now.getMonth() - bd.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < bd.getDate())) age--;
    return age;
  };

  return { $, $$, formatPrice, debounce, escapeHTML, renderStars, showToast, reviewAvatarColor, getRatingBars, calcAge };
})();