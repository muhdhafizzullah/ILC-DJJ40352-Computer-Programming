/**
 * Quiz Engine for DJJ40352 C Programming
 * 5 multiple-choice questions per topic from deck content
 * Instant feedback with one-line explanation and retry capability
 * Integrates with Student Progress & Google Sheet Cloud Sync
 */

const DJMQuiz = (function() {
  return {
    init: function(topicId, quizData) {
      const container = document.getElementById(`quiz-container-${topicId}`);
      if (!container || !quizData || quizData.length === 0) return;

      let html = `
        <div class="quiz-header">
          <div class="quiz-header-title">Topic ${topicId} • Knowledge Check Quiz</div>
          <div class="quiz-header-badge">5 Questions</div>
        </div>
        <div class="quiz-body">
          <div id="quiz-score-${topicId}" class="quiz-score-banner"></div>
          <form id="quiz-form-${topicId}">
      `;

      quizData.forEach((q, idx) => {
        const qNum = idx + 1;
        html += `
          <div class="quiz-item" id="q-item-${topicId}-${qNum}">
            <div class="quiz-question-text"><strong>Q${qNum}:</strong> ${q.question}</div>
            <div class="quiz-options">
        `;
        q.options.forEach((opt, optIdx) => {
          html += `
            <label class="quiz-option-label" id="q-label-${topicId}-${qNum}-${optIdx}">
              <input type="radio" name="q_${topicId}_${qNum}" value="${optIdx}">
              <span>${opt}</span>
            </label>
          `;
        });
        html += `
            </div>
            <div class="quiz-feedback" id="feedback-${topicId}-${qNum}"></div>
          </div>
        `;
      });

      html += `
            <div class="quiz-actions">
              <button type="button" class="btn-submit-quiz" id="btn-submit-quiz-${topicId}">Submit Answers</button>
              <button type="button" class="btn-retry-quiz" id="btn-retry-quiz-${topicId}" style="display:none;">Retry Quiz</button>
            </div>
          </form>
        </div>
      `;

      container.innerHTML = html;

      // Event Listeners
      const submitBtn = document.getElementById(`btn-submit-quiz-${topicId}`);
      const retryBtn = document.getElementById(`btn-retry-quiz-${topicId}`);
      const scoreBanner = document.getElementById(`quiz-score-${topicId}`);

      submitBtn.addEventListener('click', () => {
        let score = 0;
        let allAnswered = true;

        quizData.forEach((q, idx) => {
          const qNum = idx + 1;
          const selected = document.querySelector(`input[name="q_${topicId}_${qNum}"]:checked`);
          const fb = document.getElementById(`feedback-${topicId}-${qNum}`);

          if (!selected) {
            allAnswered = false;
            fb.className = 'quiz-feedback incorrect';
            fb.textContent = 'Please select an answer for this question.';
            fb.style.display = 'block';
            return;
          }

          const chosenIdx = parseInt(selected.value, 10);
          if (chosenIdx === q.correct) {
            score++;
            fb.className = 'quiz-feedback correct';
            fb.innerHTML = `<strong>Correct!</strong> ${q.explanation}`;
          } else {
            fb.className = 'quiz-feedback incorrect';
            fb.innerHTML = `<strong>Incorrect.</strong> ${q.explanation}`;
          }
          fb.style.display = 'block';

          // Disable inputs after submit
          const radios = document.querySelectorAll(`input[name="q_${topicId}_${qNum}"]`);
          radios.forEach(r => r.disabled = true);
        });

        scoreBanner.style.display = 'block';
        const scoreStr = `${score} / ${quizData.length}`;
        if (score === quizData.length) {
          scoreBanner.style.backgroundColor = '#E6F4EA';
          scoreBanner.style.color = '#137333';
          scoreBanner.innerHTML = `🎉 <strong>Tahniah! Skor: ${scoreStr} (100%).</strong> Anda telah menguasai Topik ${topicId}! Sila klik butang <em>Hantar Kemajuan ke Pensyarah</em> di bawah untuk merekodkan skor anda.`;
        } else {
          scoreBanner.style.backgroundColor = '#FFF8E6';
          scoreBanner.style.color = '#7A5308';
          scoreBanner.innerHTML = `<strong>Skor Anda: ${scoreStr}.</strong> Ulang kaji penjelasan di atas dan klik 'Retry Quiz' untuk cuba lagi, atau klik <em>Hantar Kemajuan ke Pensyarah</em> untuk menghantar skor semasa anda.`;
        }

        submitBtn.style.display = 'none';
        retryBtn.style.display = 'inline-block';

        // Auto-attempt sync if profile exists
        if (typeof DJMTracker !== 'undefined' && DJMTracker.getProfile()) {
          DJMTracker.sendProgressToCloud(topicId, scoreStr).catch(() => {});
        }
      });

      retryBtn.addEventListener('click', () => {
        const radios = container.querySelectorAll('input[type="radio"]');
        radios.forEach(r => {
          r.disabled = false;
          r.checked = false;
        });

        const feedbacks = container.querySelectorAll('.quiz-feedback');
        feedbacks.forEach(f => {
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
