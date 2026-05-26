// ============================================================
// EduPlatform — Instructor Dashboard V2 — Ultra-Professional
// ============================================================
window.Pages = window.Pages || {};

window.Pages.instructorDashboard = {
  render: function () {
    var data = App.dashboardData;
    var user = Auth.getUser();
    var statsData = (data && data.stats) ? data.stats : {};
    
    // In this API, we might not have 'students' populated directly in dashboard, 
    // so we'll mock the table just visually if data isn't full, but show real stats.
    var students = window.AppData.students || [];

    var stats =
      '<div class="stats-grid stats-grid-3">' +
        Components.statCard('Étudiants actifs', statsData.totalStudents || '0', '👥', '#FFB020', 'tous modules confondus') +
        Components.statCard('Cours publiés', statsData.coursesCreated || '0', '📚', '#00CFFF', 'sur la plateforme') +
        Components.statCard('Inscriptions', statsData.totalEnrollments || '0', '✅', '#00E5A0', 'au total') +
      '</div>';

    // Student progress table (visually kept but reading from array if present)
    var rowsHtml = '';
    if (students.length === 0) {
      rowsHtml = '<div style="padding:20px;text-align:center;color:#4A5A7A;font-size:13px">Pas d\'étudiants pour le moment.</div>';
    } else {
      students.forEach(function (s, i) {
        var noteColor = s.avg >= 16 ? '#00E5A0' : s.avg >= 14 ? '#FFB020' : '#FF5470';
        var barColor = s.avg >= 16 ? '#00E5A0' : s.avg >= 14 ? '#FFB020' : '#FF5470';
        var statusLabel = s.avg >= 16 ? 'Excellent' : s.avg >= 14 ? 'Bien' : 'À suivre';
        var statusBg = noteColor + '15';

        rowsHtml +=
          '<div class="data-table-row fade-in-up stagger-' + Math.min(i+1, 8) + '" style="grid-template-columns:2.5fr 1.2fr 0.8fr 1fr">' +
            '<div style="display:flex;align-items:center;gap:12px">' +
              Components.avatar(s.avatar, barColor, 'sm') +
              '<div>' +
                '<div style="font-size:13px;font-weight:600;color:#EEF2FF">' + s.name + '</div>' +
                '<div style="font-size:11px;color:#4A5A7A">' + s.email + '</div>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;margin-bottom:5px">' +
                '<span style="font-size:10px;color:#4A5A7A">Progression</span>' +
                '<span style="font-size:10px;font-weight:700;color:' + barColor + '">' + s.progress + '%</span>' +
              '</div>' +
              Components.progressBar(s.progress, barColor, 4) +
            '</div>' +
            '<div style="text-align:center">' +
              '<span style="font-size:18px;font-weight:800;color:' + noteColor + ';font-family:\'Syne\',sans-serif">' + s.avg + '</span>' +
              '<span style="font-size:11px;color:#4A5A7A">/20</span>' +
            '</div>' +
            '<div style="text-align:center">' + Components.badge(statusLabel, noteColor, statusBg) + '</div>' +
          '</div>';
      });
    }

    var quickActions =
      '<div class="card" style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:32px">' +
        Components.button('📚 Nouveau cours', { variant: 'primary', small: true, onClick: "App.navigate('add-course')" }) +
        Components.button('📝 Créer un quiz', { variant: 'ghost', small: true }) +
        Components.button('📊 Exporter les notes', { variant: 'ghost', small: true }) +
      '</div>';

    return '<div class="page">' +
      '<div class="page-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">' +
        '<div>' +
          '<h2 style="margin:0;font-size:24px;font-family:\'Syne\',sans-serif;font-weight:800">Espace Formateur</h2>' +
          '<p style="margin:4px 0 0;font-size:14px;color:#8B9EC7">' + user.name + ' · Formateur EduPlatform</p>' +
        '</div>' +
        '<div>' + Components.badge('Formateur', '#FFB020', 'rgba(255,176,32,0.12)') + '</div>' +
      '</div>' +
      stats +
      quickActions +
      '<h3 style="font-size:16px;margin-bottom:16px;display:flex;align-items:center;gap:8px">👥 Suivi des étudiants <span style="font-size:12px;color:#4A5A7A;font-weight:400">' + students.length + ' affichés</span></h3>' +
      '<div class="data-table">' +
        '<div class="data-table-header" style="grid-template-columns:2.5fr 1.2fr 0.8fr 1fr">' +
          '<div class="data-table-header-cell">Étudiant</div>' +
          '<div class="data-table-header-cell">Progression</div>' +
          '<div class="data-table-header-cell">Moyenne</div>' +
          '<div class="data-table-header-cell">Statut</div>' +
        '</div>' +
        rowsHtml +
      '</div>' +
    '</div>';
  }
};

