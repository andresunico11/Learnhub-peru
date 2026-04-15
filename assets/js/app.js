/**
 * app.js
 * Main application bootstrap.
 * Runs on every page: inits progress bar, injects user name, handles resets.
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Render global progress bar
  Progress.render();

  // 2. Inject user name wherever [data-user-name] exists
  const profile = Storage.getProfile();
  document.querySelectorAll('[data-user-name]').forEach(el => {
    if (profile.name) el.textContent = profile.name;
  });

  // 3. On index page: check if user has already started and show resume option
  const resumePanel = document.getElementById('resume-panel');
  if (resumePanel && Storage.getCompletedCount() > 0) {
    resumePanel.classList.remove('hidden');
    const label = resumePanel.querySelector('[data-resume-label]');
    if (label) label.textContent = `Retomá donde dejaste (${Storage.getCompletedCount()} pasos completados)`;
  }

  // 4. Reset button (dev helper, hidden in UI by default)
  const resetBtn = document.getElementById('dev-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('¿Reiniciar todo el progreso?')) {
        Storage.clearAll();
        window.location.href = 'index.html';
      }
    });
  }

});
