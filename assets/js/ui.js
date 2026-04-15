/**
 * ui.js
 * Reusable UI helpers: step navigation, toasts, checklists, clipboard.
 */

const UI = (() => {
  // — Step screens —
  function showStep(id) {
    document.querySelectorAll('.step-screen').forEach(s => {
      s.classList.add('hidden');
      s.classList.remove('animate-in');
    });
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('hidden');
    // Force reflow so animation re-fires
    void el.offsetWidth;
    el.classList.add('animate-in');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // — Step dots —
  function updateDots(current, total, containerId = 'step-dots') {
    const el = document.getElementById(containerId);
    if (!el) return;
    let html = '';
    for (let i = 0; i < total; i++) {
      const cls = i < current ? 'done' : i === current ? 'active' : '';
      html += `<div class="step-dot ${cls}"></div>`;
    }
    html += `<span class="step-label">${current + 1} / ${total}</span>`;
    el.innerHTML = html;
  }

  // — Toast notifications —
  function toast(message, type = 'success') {
    // Remove any existing toast
    document.querySelectorAll('.lh-toast').forEach(t => t.remove());
    const el = document.createElement('div');
    el.className = 'lh-toast';
    el.style.background = type === 'success' ? 'var(--success)'
                        : type === 'error'   ? 'var(--error)'
                        : 'var(--text-primary)';
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.3s';
      setTimeout(() => el.remove(), 300);
    }, 2200);
  }

  // — Clipboard —
  function copyText(text, successMsg = '¡Copiado!') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast(successMsg));
    } else {
      // Fallback for older browsers
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { document.execCommand('copy'); toast(successMsg); } catch {}
      ta.remove();
    }
  }

  // — Checklist rendering & toggle —
  function renderChecklist(containerId, items, storageKey) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const saved = Storage.getChecklist(storageKey);

    const html = items.map((item, i) => `
      <div class="checklist-item ${saved.includes(i) ? 'checked' : ''}"
           data-index="${i}"
           data-key="${storageKey}"
           onclick="UI.toggleChecklistItem(this)">
        <div class="check-icon"></div>
        <span class="checklist-text">${item}</span>
      </div>
    `).join('');

    container.innerHTML = `<div class="checklist">${html}</div>`;
    _updateChecklistCount(containerId, storageKey, items.length);
  }

  function toggleChecklistItem(el) {
    el.classList.toggle('checked');
    const index = parseInt(el.dataset.index);
    const key   = el.dataset.key;
    const saved = Storage.getChecklist(key);
    const updated = el.classList.contains('checked')
      ? [...new Set([...saved, index])]
      : saved.filter(i => i !== index);
    Storage.setChecklist(key, updated);

    // Update counter if present
    const container = el.closest('[id]');
    if (container) {
      const total = container.querySelectorAll('.checklist-item').length;
      _updateChecklistCount(container.id, key, total);
    }
  }

  function _updateChecklistCount(containerId, storageKey, total) {
    const countEl = document.getElementById(`checklist-count-${storageKey}`);
    if (!countEl) return;
    const done = Storage.getChecklist(storageKey).length;
    countEl.textContent = `${done} / ${total} completados`;
  }

  // — Enable/disable a button —
  function enableBtn(id) {
    const el = document.getElementById(id);
    if (el) el.disabled = false;
  }
  function disableBtn(id) {
    const el = document.getElementById(id);
    if (el) el.disabled = true;
  }

  // — Fill a text element —
  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text || '—';
  }

  return {
    showStep,
    updateDots,
    toast,
    copyText,
    renderChecklist,
    toggleChecklistItem,
    enableBtn,
    disableBtn,
    setText,
  };
})();
