/**
 * storage.js
 * Handles all localStorage operations with namespaced keys.
 * Keys: lh_user_profile, lh_offer_data, lh_progress, lh_checklists, lh_scores
 */

const Storage = (() => {
  const KEYS = {
    USER_PROFILE: 'lh_user_profile',
    OFFER_DATA:   'lh_offer_data',
    PROGRESS:     'lh_progress',
    CHECKLISTS:   'lh_checklists',
    SCORES:       'lh_scores',
  };

  // — Raw operations —
  function get(key) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : null;
    } catch { return null; }
  }

  function set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }

  function merge(key, partial) {
    const existing = get(key) || {};
    return set(key, { ...existing, ...partial });
  }

  function remove(key) { localStorage.removeItem(key); }

  function clearAll() { Object.values(KEYS).forEach(k => remove(k)); }

  // — Profile —
  function getProfile() { return get(KEYS.USER_PROFILE) || {}; }
  function setProfile(data) { return merge(KEYS.USER_PROFILE, data); }

  // — Offer —
  function getOffer() { return get(KEYS.OFFER_DATA) || {}; }
  function setOffer(data) { return merge(KEYS.OFFER_DATA, data); }

  // — Progress —
  function getProgress() {
    return get(KEYS.PROGRESS) || { completed: [], current: 'index' };
  }
  function markComplete(module) {
    const p = getProgress();
    if (!p.completed.includes(module)) p.completed.push(module);
    p.current = module;
    return set(KEYS.PROGRESS, p);
  }
  function isComplete(module) { return getProgress().completed.includes(module); }
  function getCompletedCount() { return getProgress().completed.length; }

  // — Checklists —
  function getChecklists() { return get(KEYS.CHECKLISTS) || {}; }
  function getChecklist(id) { return getChecklists()[id] || []; }
  function setChecklist(id, items) {
    const c = getChecklists();
    c[id] = items;
    return set(KEYS.CHECKLISTS, c);
  }

  // — Scores —
  function getScores() { return get(KEYS.SCORES) || {}; }
  function setScore(id, score) {
    const s = getScores();
    s[id] = score;
    return set(KEYS.SCORES, s);
  }
  function getScore(id) { return (getScores())[id] ?? null; }

  // — Selected product (Module 1) —
  function getSelectedProduct() { return getProfile().selectedProduct || null; }

  return {
    KEYS,
    get, set, merge, remove, clearAll,
    getProfile, setProfile,
    getOffer, setOffer,
    getProgress, markComplete, isComplete, getCompletedCount,
    getChecklist, setChecklist, getChecklists,
    getScores, setScore, getScore,
    getSelectedProduct,
  };
})();
