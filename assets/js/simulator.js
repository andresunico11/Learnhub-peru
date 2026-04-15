/**
 * simulator.js
 * WhatsApp conversation simulator for sales training (Module 5).
 */

const Simulator = (() => {
  let _scenarios   = [];
  let _currentIdx  = 0;
  let _score       = 0;
  let _containerId = '';
  let _onComplete  = null;

  function init(containerId, scenarios, onComplete) {
    _containerId = containerId;
    _scenarios   = scenarios;
    _currentIdx  = 0;
    _score       = 0;
    _onComplete  = onComplete || null;
    _render();
  }

  function _render() {
    const container = document.getElementById(_containerId);
    if (!container) return;
    const scenario = _scenarios[_currentIdx];
    const total    = _scenarios.length;

    container.innerHTML = `
      <div class="scenario-header">
        <span class="chip">${scenario.tag || 'Escenario'}</span>
        <span class="scenario-counter">${_currentIdx + 1} / ${total}</span>
      </div>

      <div class="chat-container" id="sim-chat-${_currentIdx}">
        <div class="chat-bubble chat-bubble-client">
          <div class="chat-sender">Cliente</div>
          ${scenario.clientMessage}
        </div>
      </div>

      <p class="text-sm mb-3" style="color:var(--text-muted);font-weight:600;">
        ¿Cómo respondés?
      </p>

      <div class="chat-options" id="sim-opts-${_currentIdx}">
        ${scenario.options.map((opt, i) => `
          <button class="chat-option-btn"
                  onclick="Simulator._pick(${i}, ${scenario.correctIndex}, ${JSON.stringify(scenario).replace(/"/g,'&quot;')})">
            ${opt.text}
          </button>
        `).join('')}
      </div>

      <div class="quiz-feedback" id="sim-fb-${_currentIdx}"></div>
    `;
  }

  function _pick(selectedIdx, correctIdx, scenario) {
    const opts  = document.querySelectorAll(`#sim-opts-${_currentIdx} .chat-option-btn`);
    const chat  = document.getElementById(`sim-chat-${_currentIdx}`);
    const fb    = document.getElementById(`sim-fb-${_currentIdx}`);
    const isOk  = selectedIdx === correctIdx;

    opts.forEach(o => o.disabled = true);
    opts[correctIdx].classList.add('correct-answer');
    if (!isOk) opts[selectedIdx].classList.add('wrong-answer');

    if (isOk) _score++;

    // Show seller response in chat
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble chat-bubble-seller';
    bubble.innerHTML = `<div class="chat-sender">Vos</div>${scenario.options[correctIdx].response}`;
    chat.appendChild(bubble);
    chat.scrollTop = chat.scrollHeight;

    // Feedback
    fb.textContent = isOk ? scenario.feedbackCorrect : scenario.feedbackWrong;
    fb.className   = `quiz-feedback show ${isOk ? 'correct' : 'wrong'}`;

    // Next / finish button
    setTimeout(() => {
      const nextBtn = document.createElement('button');
      const isLast  = _currentIdx >= _scenarios.length - 1;
      nextBtn.className = 'btn btn-primary w-full mt-4';
      nextBtn.textContent = isLast ? 'Ver resultado final →' : 'Siguiente escenario →';
      nextBtn.onclick = () => {
        if (isLast) _finish();
        else { _currentIdx++; _render(); }
      };
      document.getElementById(_containerId).appendChild(nextBtn);
    }, 500);
  }

  function _finish() {
    const container = document.getElementById(_containerId);
    const pct = Math.round((_score / _scenarios.length) * 100);
    Storage.setScore('modulo-5', pct);

    const emoji = pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪';
    const label = pct >= 80 ? '¡Sos un crack cerrando ventas!'
                : pct >= 50 ? '¡Buen trabajo! Seguí practicando.'
                : 'Repasá los scripts y volvé a intentarlo.';

    container.innerHTML = `
      <div class="score-ring-container">
        <div class="score-ring" style="--score:${pct}">
          <span class="score-ring-value">${pct}%</span>
        </div>
        <div style="font-size:2rem;margin-bottom:8px">${emoji}</div>
        <h3 style="font-weight:800;margin-bottom:6px">${label}</h3>
        <p class="text-sm text-muted">${_score} de ${_scenarios.length} respuestas correctas</p>
      </div>
    `;

    if (typeof _onComplete === 'function') _onComplete(pct);
    document.dispatchEvent(new CustomEvent('simulator:complete', { detail: { score: pct } }));
  }

  return { init, _pick };
})();
