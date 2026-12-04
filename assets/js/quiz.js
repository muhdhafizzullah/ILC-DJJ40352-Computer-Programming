/**
 * Quiz Engine for DJJ40352 – Computer Programming
 * 5 multiple-choice questions per topic built strictly from deck content.
 * Instant feedback with one-line explanation and retry capability.
 */

const DJMQuiz = (function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  return {
    init: function (topicId, quizData) {
      const container = document.getElementById(`quiz-container-${topicId}`);
      if (!container || !Array.isArray(quizData) || quizData.length === 0) return;

      let html = `
        <div class="quiz-box">
          <div class="quiz-header">
            <div class="quiz-header-title">Topic ${topicId} • Knowledge Check Quiz</div>
            <div class="quiz-header-badge">${quizData.length} Questions</div>
          </div>
          <div class="quiz-body">
            <div id="quiz-score-${topicId}" class="quiz-score-banner" role="status" aria-live="polite"></div>
            <form id="quiz-form-${topicId}">
      `;

      quizData.forEach((q, idx) => {
        const qNum = idx + 1;
        html += `
          <fieldset class="quiz-item" id="q-item-${topicId}-${qNum}">
            <legend class="quiz-question-text">Q${qNum}. ${escapeHtml(q.question)}</legend>
            <div class="quiz-options">
        `;
        q.options.forEach((opt, optIdx) => {
          const inputId = `q_${topicId}_${qNum}_${optIdx}`;
          html += `
            <label class="quiz-option-label" for="${inputId}">
              <input type="radio" id="${inputId}" name="q_${topicId}_${qNum}" value="${optIdx}">
              <span>${escapeHtml(opt)}</span>
            </label>
          `;
        });
        html += `
            </div>
            <div class="quiz-feedback" id="feedback-${topicId}-${qNum}" role="status"></div>
          </fieldset>
        `;
      });

      html += `
              <div class="quiz-actions">
                <button type="button" class="btn-submit-quiz" id="btn-submit-quiz-${topicId}">Check Answers</button>
                <button type="button" class="btn-retry-quiz" id="btn-retry-quiz-${topicId}" style="display:none;">Retry Quiz</button>
              </div>
            </form>
          </div>
        </div>
      `;

      container.innerHTML = html;

      const submitBtn = document.getElementById(`btn-submit-quiz-${topicId}`);
      const retryBtn = document.getElementById(`btn-retry-quiz-${topicId}`);
      const scoreBanner = document.getElementById(`quiz-score-${topicId}`);
      let quizStartTs = null;

      container.addEventListener('change', () => {
        if (!quizStartTs) quizStartTs = Date.now();
      });

      submitBtn.addEventListener('click', () => {
        let score = 0;
        const elapsedSec = quizStartTs ? Math.max(1, Math.round((Date.now() - quizStartTs) / 1000)) : 0;
        const elapsedTxt = `${Math.floor(elapsedSec / 60)}m ${String(elapsedSec % 60).padStart(2, '0')}s`;

        quizData.forEach((q, idx) => {
          const qNum = idx + 1;
          const selected = container.querySelector(`input[name="q_${topicId}_${qNum}"]:checked`);
          const fb = document.getElementById(`feedback-${topicId}-${qNum}`);

          if (!selected) {
            fb.className = 'quiz-feedback incorrect';
            fb.textContent = 'No answer selected. ' + q.explanation;
            fb.style.display = 'block';
          } else {
            const chosenIdx = parseInt(selected.value, 10);
            if (chosenIdx === q.correct) {
              score++;
              fb.className = 'quiz-feedback correct';
              fb.innerHTML = `<strong>Correct.</strong> ${escapeHtml(q.explanation)}`;
            } else {
              fb.className = 'quiz-feedback incorrect';
              fb.innerHTML = `<strong>Not quite.</strong> ${escapeHtml(q.explanation)}`;
            }
            fb.style.display = 'block';
          }

          container.querySelectorAll(`input[name="q_${topicId}_${qNum}"]`).forEach((r) => {
            r.disabled = true;
          });
        });

        scoreBanner.style.display = 'block';
        if (score === quizData.length) {
          scoreBanner.style.backgroundColor = '#E8F6EC';
          scoreBanner.style.color = '#14532D';
          scoreBanner.style.borderColor = '#86EFAC';
          scoreBanner.innerHTML = `<strong>Score: ${score} / ${quizData.length} (100%).</strong> Well done — you answered every question correctly.`;
        } else {
          scoreBanner.style.backgroundColor = '#FFF8E6';
          scoreBanner.style.color = '#7A5200';
          scoreBanner.style.borderColor = '#E1AB37';
          scoreBanner.innerHTML = `<strong>Score: ${score} / ${quizData.length}.</strong> Review the explanations below and click <em>Retry Quiz</em> to try again.`;
        }

        submitBtn.style.display = 'none';
        retryBtn.style.display = 'inline-block';
        scoreBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        if (typeof DJMTracker !== 'undefined' && DJMTracker.logRecord) {
          DJMTracker.logRecord('Quiz', topicId, `${score}/${quizData.length} | Time: ${elapsedTxt}`, `Topic ${topicId} MCQ Quiz (${elapsedTxt})`);
        }
      });

      retryBtn.addEventListener('click', () => {
        container.querySelectorAll('input[type="radio"]').forEach((r) => {
          r.disabled = false;
          r.checked = false;
        });
        container.querySelectorAll('.quiz-feedback').forEach((f) => {
          f.style.display = 'none';
          f.textContent = '';
        });
        scoreBanner.style.display = 'none';
        retryBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
      });
    }
  };
})();
