// ============================================================
// EduPlatform — Quiz Page V2 — Ultra-Professional
// ============================================================
window.Pages = window.Pages || {};

window.Pages.quiz = {
  currentCourse: null,
  currentStep: 0,
  answers: {},
  isDone: false,

  start: function (courseId) {
    this.currentCourse = AppData.courses.find(function (c) { return c.id === courseId; });
    this.currentStep = 0;
    this.answers = {};
    this.isDone = false;
  },

  render: function () {
    if (!this.currentCourse) return '<div class="page"><div class="empty-state"><div class="empty-state-icon">📝</div><div class="empty-state-text">Aucun quiz sélectionné</div></div></div>';
    if (this.isDone) return this._renderResults();
    return this._renderQuestion();
  },

  _renderQuestion: function () {
    var questions = AppData.quizQuestions;
    var q = questions[this.currentStep];
    var course = this.currentCourse;
    var step = this.currentStep;
    var total = questions.length;
    var self = this;
    var pct = Math.round(((step + 1) / total) * 100);

    // Progress dots
    var dotsHtml = '';
    for (var i = 0; i < total; i++) {
      var dotBg = i < step ? course.color : (i === step ? course.color : 'rgba(255,255,255,0.08)');
      var dotOpacity = i === step ? '1' : (i < step ? '0.6' : '1');
      dotsHtml += '<div class="quiz-progress-dot" style="background:' + dotBg + ';opacity:' + dotOpacity + '"></div>';
    }

    // Options
    var optionsHtml = '';
    var letters = ['A', 'B', 'C', 'D'];
    q.opts.forEach(function (opt, idx) {
      var selected = self.answers[step] === idx;
      var sB = selected ? 'border-color:' + course.color + ';' : '';
      var sBg = selected ? 'background:' + course.color + '0a;' : '';
      var sW = selected ? 'font-weight:600;color:#EEF2FF;' : '';
      var mS = selected
        ? 'background:' + course.color + ';border-color:' + course.color + ';color:#000;'
        : '';

      optionsHtml +=
        '<div class="quiz-option' + (selected ? ' selected' : '') + '" style="' + sB + sBg + sW + '" onclick="QuizPage.selectAnswer(' + idx + ')">' +
          '<div class="quiz-option-marker" style="' + mS + '">' + (selected ? '✓' : letters[idx]) + '</div>' +
          '<span style="flex:1">' + opt + '</span>' +
          (selected ? '<span style="font-size:14px">✅</span>' : '') +
        '</div>';
    });

    var canNext = self.answers[step] !== undefined;
    var isLast = step >= total - 1;
    var nextText = isLast ? 'Terminer le quiz →' : 'Suivant →';

    return '<div class="page"><div class="quiz-container">' +
      // Header
      '<div class="quiz-header">' +
        '<div>' +
          '<div style="font-size:11px;color:' + course.color + ';font-weight:700;font-family:\'Syne\',sans-serif;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">' + course.icon + ' ' + course.title + '</div>' +
          '<div style="font-family:\'Syne\',sans-serif;font-weight:800;font-size:18px;color:#EEF2FF">Question ' + (step + 1) + ' <span style="color:#4A5A7A;font-weight:400;font-size:14px">sur ' + total + '</span></div>' +
        '</div>' +
        '<div style="text-align:right">' +
          '<div style="font-size:22px;font-weight:800;color:' + course.color + ';font-family:\'Syne\',sans-serif">' + pct + '%</div>' +
          '<div style="font-size:10px;color:#4A5A7A">complété</div>' +
        '</div>' +
      '</div>' +

      // Progress bar
      '<div style="margin-bottom:28px">' + Components.progressBar(pct, course.color, 6) + '</div>' +

      // Question card
      '<div class="quiz-card">' +
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:20px">' +
          '<div style="width:32px;height:32px;border-radius:10px;background:' + course.color + '10;display:flex;align-items:center;justify-content:center;font-size:14px;font-family:\'Syne\',sans-serif;font-weight:800;color:' + course.color + '">' + (step + 1) + '</div>' +
          '<span style="font-size:11px;color:#4A5A7A;font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Choisissez la bonne réponse</span>' +
        '</div>' +
        '<p style="font-size:17px;font-weight:500;line-height:1.6;margin:0 0 28px;color:#EEF2FF">' + q.q + '</p>' +
        '<div class="quiz-options">' + optionsHtml + '</div>' +
      '</div>' +

      // Actions
      '<div class="quiz-actions">' +
        (step > 0 ? Components.button('← Précédent', { variant: 'ghost', onClick: 'QuizPage.prevQuestion()' }) : '<div></div>') +
        Components.button(nextText, { variant: canNext ? 'primary' : 'ghost', onClick: 'QuizPage.nextQuestion()' }) +
      '</div>' +

      // Dots
      '<div style="display:flex;justify-content:center;margin-top:24px">' +
        '<div class="quiz-progress-dots">' + dotsHtml + '</div>' +
      '</div>' +
    '</div></div>';
  },

  _renderResults: function () {
    var questions = AppData.quizQuestions;
    var course = this.currentCourse;
    var self = this;
    var score = 0;
    Object.keys(this.answers).forEach(function (k) {
      if (questions[parseInt(k)].ans === self.answers[k]) score++;
    });
    var noteOn20 = ((score / questions.length) * 20).toFixed(1);
    var pct = Math.round((score / questions.length) * 100);
    var passed = score >= 3;

    var emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👏' : pct >= 40 ? '💪' : '📚';
    var title = pct >= 80 ? 'Excellent travail !' : pct >= 60 ? 'Bon résultat !' : pct >= 40 ? 'Encourageant !' : 'Continuez vos efforts !';
    var titleColor = pct >= 80 ? '#00E5A0' : pct >= 60 ? '#00CFFF' : pct >= 40 ? '#FFB020' : '#FF5470';

    return '<div class="page"><div class="quiz-results">' +
      '<div style="font-size:72px;margin-bottom:20px;animation:float 3s ease-in-out infinite">' + emoji + '</div>' +
      '<h2 style="font-size:32px;margin:0 0 8px;color:' + titleColor + ';font-family:\'Syne\',sans-serif;font-weight:800">' + title + '</h2>' +
      '<p style="color:#8B9EC7;font-size:15px;margin-bottom:32px">' + course.icon + ' ' + course.title + '</p>' +

      '<div class="quiz-results-grid">' +
        '<div class="card" style="text-align:center;padding:24px 16px">' +
          '<div style="font-size:36px;font-weight:800;color:' + titleColor + ';font-family:\'Syne\',sans-serif;line-height:1">' + score + '<span style="font-size:18px;color:#4A5A7A">/' + questions.length + '</span></div>' +
          '<div style="font-size:11px;color:#8B9EC7;margin-top:8px;font-weight:500">Bonnes réponses</div>' +
        '</div>' +
        '<div class="card" style="text-align:center;padding:24px 16px">' +
          '<div style="font-size:36px;font-weight:800;color:#00CFFF;font-family:\'Syne\',sans-serif;line-height:1">' + noteOn20 + '</div>' +
          '<div style="font-size:11px;color:#8B9EC7;margin-top:8px;font-weight:500">Note sur 20</div>' +
        '</div>' +
        '<div class="card" style="text-align:center;padding:24px 16px">' +
          '<div style="font-size:36px;font-weight:800;color:#A855F7;font-family:\'Syne\',sans-serif;line-height:1">' + pct + '<span style="font-size:18px">%</span></div>' +
          '<div style="font-size:11px;color:#8B9EC7;margin-top:8px;font-weight:500">Réussite</div>' +
        '</div>' +
      '</div>' +

      // Performance bar
      '<div style="width:100%;max-width:380px;margin-bottom:32px">' +
        '<div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:12px">' +
          '<span style="color:#8B9EC7">Performance</span>' +
          '<span style="color:' + titleColor + ';font-weight:700">' + pct + '%</span>' +
        '</div>' +
        Components.progressBar(pct, titleColor, 8) +
      '</div>' +

      '<div style="display:flex;gap:12px">' +
        Components.button('Retour au cours →', { variant: 'primary', onClick: 'QuizPage.finish()' }) +
        Components.button('Refaire le quiz', { variant: 'ghost', onClick: 'QuizPage.retry()' }) +
      '</div>' +
    '</div></div>';
  },

  selectAnswer: function (index) {
    this.answers[this.currentStep] = index;
    App.render();
  },

  prevQuestion: function () {
    if (this.currentStep > 0) {
      this.currentStep--;
      App.render();
    }
  },

  nextQuestion: function () {
    if (this.answers[this.currentStep] === undefined) return;
    if (this.currentStep < AppData.quizQuestions.length - 1) {
      this.currentStep++;
    } else {
      this.isDone = true;
      this.shootConfetti();
      this.saveResult();
    }
    App.render();
  },

  saveResult: function() {
    var questions = AppData.quizQuestions;
    var self = this;
    var score = 0;
    Object.keys(this.answers).forEach(function(k) {
      if (questions[parseInt(k)].ans === self.answers[k]) score++;
    });
    // Save to API
    Api.post('/grades', {
      course_id: this.currentCourse.id,
      score: score,
      total: questions.length
    }).then(function() {
      if (window.Notifications) window.Notifications.showToast({ icon:"🎓", text:"Résultat sauvegardé !", color:"#00E5A0" });
    }).catch(function(err) {
      if (window.Notifications) window.Notifications.showToast({ icon:"❌", text:"Erreur de sauvegarde", color:"#FF5470" });
    });
  },

  retry: function () {
    this.currentStep = 0;
    this.answers = {};
    this.isDone = false;
    App.render();
  },

  finish: function () {
    this.currentCourse = null;
    this.isDone = false;
    var role = Auth.getRole();
    var courseView = role === 'instructor' ? 'my-courses' : role === 'admin' ? 'all-courses' : 'courses';
    App.navigate(courseView);
  },

  shootConfetti: function() {
    var colors = ['#00CFFF', '#00E5A0', '#FFB020', '#A855F7', '#FF5470'];
    var confettiContainer = document.createElement('div');
    confettiContainer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:99999;overflow:hidden;';
    document.body.appendChild(confettiContainer);

    for (var i = 0; i < 100; i++) {
      var confetti = document.createElement('div');
      var color = colors[Math.floor(Math.random() * colors.length)];
      var left = Math.random() * 100;
      var animDuration = Math.random() * 3 + 2;
      var animDelay = Math.random() * 0.5;
      var size = Math.random() * 8 + 6;

      confetti.style.cssText = 'position:absolute;top:-20px;left:' + left + 'vw;width:' + size + 'px;height:' + size * 1.5 + 'px;background:' + color + ';border-radius:2px;animation:confettiFall ' + animDuration + 's ease-in ' + animDelay + 's forwards;opacity:0.8;';
      confettiContainer.appendChild(confetti);
    }

    // Add keyframes dynamically if not present
    if (!document.getElementById('confetti-keyframes')) {
      var style = document.createElement('style');
      style.id = 'confetti-keyframes';
      style.innerHTML = '@keyframes confettiFall { 0% { transform: translateY(-20px) rotate(0deg); opacity: 1; } 100% { transform: translateY(110vh) rotate(720deg); opacity: 0; } }';
      document.head.appendChild(style);
    }

    setTimeout(function() {
      if (confettiContainer.parentNode) {
        confettiContainer.parentNode.removeChild(confettiContainer);
      }
    }, 5000);
  }
};

window.QuizPage = window.Pages.quiz;
