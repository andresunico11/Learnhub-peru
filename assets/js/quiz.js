/**
 * quiz.js
 * Quiz rendering and scoring logic.
 */

const Quiz = (() => {
  let _data = [];

  async function load() {
    try {
      const res = await fetch('assets/data/quiz-data.json');
      _data = await res.json();
    } catch {
      _data = [];
    }
    return _data;
  }

  function getData() { return _data; }

  /**
   * Render a single quiz question into containerId.
   * onAnswer(isCorrect) is called after the user picks.
   */
  function render(containerId, quizId, onAnswer) {
    const quiz = _data.find(q => q.id === quizId);
    const container = document.getElementById(containerId);
    if (!quiz || !container) return;

    container.innerHTML = `
      <p class="quiz-question">${quiz.question}</p>
      <div class="quiz-options" id="opts-${containerId}">
        ${quiz.options.map((opt, i) => `
          <button class="quiz-option"
                  data-index="${i}"
                  onclick="Quiz._handleAnswer('${containerId}', ${i}, ${quiz.correctIndex}, this, ${JSON.stringify(quiz.feedback)}, ${onAnswer ? `'${onAnswer}'` : null})">
            ${opt}
          </button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="fb-${containerId}"></div>
    `;
  }

  function _handleAnswer(containerId, selectedIdx, correctIdx, btn, feedback, onAnswerFn) {
    const container = document.getElementById(containerId);
    const options   = container.querySelectorAll('.quiz-option');
    const fbEl      = document.getElementById(`fb-${containerId}`);
    const isCorrect = selectedIdx === correctIdx;

    options.forEach(o => o.disabled = true);
    options[correctIdx].classList.add('correct');
    if (!isCorrect) btn.classList.add('wrong');

    fbEl.textContent = isCorrect ? feedback.correct : feedback.wrong;
    fbEl.className = `quiz-feedback show ${isCorrect ? 'correct' : 'wrong'}`;

    // Fire callback if provided as a global function name string
    if (onAnswerFn && typeof window[onAnswerFn] === 'function') {
      window[onAnswerFn](isCorrect);
    }
  }

  return { load, getData, render, _handleAnswer };
})();
