// ============================================================
// EduPlatform — Student Dashboard (Real API)
// ============================================================
window.Pages = window.Pages || {};

window.Pages.studentDashboard = {
  render: function () {
    var data = App.dashboardData;
    var courses = (data && data.courses) ? data.courses : AppData.courses.filter(function(c) { return c.progress > 0; });
    var grades = (data && data.grades) ? data.grades : AppData.grades;
    var stats = (data && data.stats) ? data.stats : {};

    var avg = stats.average || Utils.calculateAverage(grades);
    var avgProgress = stats.avgProgress || 0;
    var quizPassed = stats.quizPassed || 0;
    var quizTotal = stats.quizTotal || 0;

    // Stats
    var statsHtml =
      '<div class="stats-grid stats-grid-4">' +
        Components.statCard('Cours inscrits', stats.coursesEnrolled || courses.length, '📚', '#00CFFF', 'formations actives') +
        Components.statCard('Progression', avgProgress + '%', '📈', '#FFB020', 'moyenne globale') +
        Components.statCard('Moyenne', avg.toFixed ? avg.toFixed(1) : avg, '⭐', '#00E5A0', 'pondérée sur 20') +
        Components.statCard('Quiz réussis', quizPassed + '/' + quizTotal, '🏆', '#A855F7', (quizTotal - quizPassed) + ' en attente') +
      '</div>';

    // Active courses
    var activeCourses = courses.filter(function (c) { return c.progress > 0; });
    var coursesHtml = '';
    activeCourses.forEach(function (c, i) {
      var modCount = c.modules || 8;
      var prog = c.progress || 0;
      var completedModules = Math.floor(modCount * (prog / 100));
      coursesHtml +=
        '<div class="course-card fade-in-up stagger-' + (i+1) + '" onclick="CoursesPage.selectCourse(' + c.id + ')">' +
          '<div style="display:flex;gap:14px;align-items:flex-start">' +
            '<div style="width:52px;height:52px;border-radius:14px;background:' + c.color + '10;display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0">' + c.icon + '</div>' +
            '<div style="flex:1;min-width:0">' +
              '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">' +
                '<h4 style="margin:0 0 4px;font-size:14px;color:#EEF2FF;line-height:1.3">' + c.title + '</h4>' +
                '<span style="font-size:22px;font-weight:800;color:' + c.color + ';font-family:\'Syne\',sans-serif;flex-shrink:0">' + c.progress + '%</span>' +
              '</div>' +
              '<div style="font-size:12px;color:#4A5A7A;margin-bottom:12px">' + c.instructor + ' · ' + completedModules + '/' + c.modules + ' modules</div>' +
              Components.progressBar(c.progress, c.color, 6) +
            '</div>' +
          '</div>' +
        '</div>';
    });

    // Today events
    var events = AppData.scheduleEvents || [];
    var todayEvents = events.filter(function (e) { return e.day === 0; });
    var eventsHtml = '';
    if (todayEvents.length === 0) {
      eventsHtml = '<div style="text-align:center;padding:24px;color:#4A5A7A;font-size:13px">Aucun cours aujourd\'hui 🎉</div>';
    } else {
      todayEvents.forEach(function (ev) {
        eventsHtml +=
          '<div style="display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid rgba(0,200,255,0.06)">' +
            '<div style="width:4px;height:32px;border-radius:4px;background:' + ev.color + ';flex-shrink:0"></div>' +
            '<div style="flex:1">' +
              '<div style="font-size:13px;font-weight:600;color:#EEF2FF">' + ev.title + '</div>' +
              '<div style="font-size:11px;color:#4A5A7A;margin-top:2px">' + ev.time + ' · ' + ev.room + '</div>' +
            '</div>' +
          '</div>';
      });
    }

    // Recent grades
    var recentGrades = grades.slice(0, 3);
    var gradesHtml = '';
    recentGrades.forEach(function (g) {
      var nc = g.note >= 16 ? '#00E5A0' : g.note >= 14 ? '#FFB020' : '#FF5470';
      gradesHtml +=
        '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid rgba(0,200,255,0.06)">' +
          '<div>' +
            '<div style="font-size:13px;font-weight:600;color:#EEF2FF">' + g.course + '</div>' +
            '<div style="font-size:11px;color:#4A5A7A;margin-top:2px">Coeff. ' + g.coeff + '</div>' +
          '</div>' +
          '<div style="font-size:18px;font-weight:800;color:' + nc + ';font-family:\'Syne\',sans-serif">' + g.note + '<span style="font-size:12px;color:#4A5A7A;font-weight:400">/20</span></div>' +
        '</div>';
    });

    var user = Auth.getUser();

    return '<div class="page">' +
      '<div class="page-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">' +
        '<div>' +
          '<h2 style="margin:0;font-size:24px;font-family:\'Syne\',sans-serif;font-weight:800">Bonjour, ' + (user ? user.name.split(' ')[0] : 'Étudiant') + ' 👋</h2>' +
          '<p style="margin:4px 0 0;font-size:14px;color:#8B9EC7">Appuyez sur <kbd style="background:rgba(255,255,255,0.1);padding:2px 6px;border-radius:4px;font-size:11px">Ctrl+K</kbd> pour la navigation rapide</p>' +
        '</div>' +
        '<div style="display:flex;gap:8px">' +
          Components.button('Voir mes cours', { variant: 'ghost', small: true, onClick: "App.navigate('courses')" }) +
          Components.button('Planning', { variant: 'ghost', small: true, onClick: "App.navigate('schedule')" }) +
        '</div>' +
      '</div>' +
      statsHtml +

      '<div class="two-col">' +
        '<div>' +
          '<h3 style="font-size:16px;margin-bottom:16px;display:flex;align-items:center;gap:8px">📚 Cours en progression <span style="font-size:12px;color:#4A5A7A;font-weight:400">' + activeCourses.length + ' actifs</span></h3>' +
          '<div style="display:grid;gap:14px">' + coursesHtml + '</div>' +
        '</div>' +
        '<div style="display:grid;gap:20px">' +
          '<div>' +
            '<h3 style="font-size:16px;margin-bottom:16px;display:flex;align-items:center;gap:8px">📊 Évolution de la moyenne</h3>' +
            '<div class="card" style="padding:16px;position:relative">' +
              '<svg viewBox="0 0 400 120" style="width:100%;height:100%;overflow:visible">' +
                '<defs><linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#00E5A0" stop-opacity="0.3" /><stop offset="100%" stop-color="#00E5A0" stop-opacity="0" /></linearGradient></defs>' +
                '<line x1="0" y1="20" x2="400" y2="20" stroke="rgba(255,255,255,0.05)" stroke-dasharray="4" />' +
                '<line x1="0" y1="60" x2="400" y2="60" stroke="rgba(255,255,255,0.05)" stroke-dasharray="4" />' +
                '<line x1="0" y1="100" x2="400" y2="100" stroke="rgba(255,255,255,0.1)" />' +
                '<path d="M0,80 L80,50 L160,70 L240,40 L320,60 L400,20 L400,100 L0,100 Z" fill="url(#chartGrad)" />' +
                '<path d="M0,80 L80,50 L160,70 L240,40 L320,60 L400,20" fill="none" stroke="#00E5A0" stroke-width="3" style="filter:drop-shadow(0 4px 6px rgba(0,229,160,0.4))" />' +
                '<circle cx="80" cy="50" r="4" fill="#0F1729" stroke="#00E5A0" stroke-width="2" />' +
                '<circle cx="160" cy="70" r="4" fill="#0F1729" stroke="#00E5A0" stroke-width="2" />' +
                '<circle cx="240" cy="40" r="4" fill="#0F1729" stroke="#00E5A0" stroke-width="2" />' +
                '<circle cx="320" cy="60" r="4" fill="#0F1729" stroke="#00E5A0" stroke-width="2" />' +
                '<circle cx="400" cy="20" r="5" fill="#00E5A0" stroke="#0F1729" stroke-width="2" style="animation:pulse 2s infinite" />' +
              '</svg>' +
              '<div style="display:flex;justify-content:space-between;font-size:10px;color:#4A5A7A;margin-top:8px">' +
                '<span>Sept</span><span>Oct</span><span>Nov</span><span>Déc</span><span>Janv</span><span>Fév</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<h3 style="font-size:16px;margin-bottom:16px;display:flex;align-items:center;gap:8px">📅 Aujourd\'hui</h3>' +
            '<div class="card">' + eventsHtml + '</div>' +
          '</div>' +
          '<div>' +
            '<h3 style="font-size:16px;margin-bottom:16px;display:flex;align-items:center;gap:8px">🎯 Dernières notes</h3>' +
            '<div class="card">' + gradesHtml + '</div>' +
            '<div style="margin-top:12px;text-align:right">' +
              Components.button('Voir toutes les notes →', { variant: 'ghost', small: true, onClick: "App.navigate('grades')" }) +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
};
