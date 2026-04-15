/**
 * progress.js
 * Manages global progress bar rendering and module navigation.
 */

const MODULES_ORDER = [
  { id: 'onboarding', label: 'Diagnóstico',      path: 'onboarding.html' },
  { id: 'modulo-1',   label: 'Qué vender',        path: 'modulo-1.html'  },
  { id: 'modulo-2',   label: 'Tu oferta',          path: 'modulo-2.html'  },
  { id: 'modulo-3',   label: 'WhatsApp',           path: 'modulo-3.html'  },
  { id: 'modulo-4',   label: 'Conseguir clientes', path: 'modulo-4.html'  },
  { id: 'modulo-5',   label: 'Cerrar ventas',      path: 'modulo-5.html'  },
  { id: 'cierre',     label: 'Cierre',             path: 'cierre.html'    },
];

const Progress = (() => {
  const TOTAL = MODULES_ORDER.length;

  function getPercent() {
    const count = Storage.getCompletedCount();
    return Math.min(Math.round((count / TOTAL) * 100), 100);
  }

  /** Renders the progress bar into the element with id="progress-bar" */
  function render() {
    const el = document.getElementById('progress-bar');
    if (!el) return;
    const pct = getPercent();
    const count = Storage.getCompletedCount();
    el.innerHTML = `
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width: ${pct}%"></div>
      </div>
      <div class="progress-meta">
        <span>${count} de ${TOTAL} pasos completados</span>
        <span>${pct}%</span>
      </div>
    `;
  }

  /** Navigate to the next module after marking current as complete */
  function completeAndNext(currentId, nextPath) {
    Storage.markComplete(currentId);
    render(); // update bar before navigation
    setTimeout(() => { window.location.href = nextPath; }, 200);
  }

  function goTo(path) { window.location.href = path; }

  function getNextPath(currentId) {
    const idx = MODULES_ORDER.findIndex(m => m.id === currentId);
    if (idx === -1 || idx >= MODULES_ORDER.length - 1) return 'cierre.html';
    return MODULES_ORDER[idx + 1].path;
  }

  return { render, completeAndNext, goTo, getPercent, getNextPath, TOTAL };
})();
