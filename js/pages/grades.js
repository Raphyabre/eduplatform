// ============================================================
// EduPlatform — Grades Page (Real API)
// ============================================================
window.Pages = window.Pages || {};

window.Pages.grades = {
  render: function () {
    var grades = window.AppData.grades || [];

    // Calculate stats
    var avg = 0;
    var totalCoeff = 0;
    var best = 0;
    var worst = 20;
    
    grades.forEach(function (g) {
      avg += g.note * g.coeff;
      totalCoeff += g.coeff;
      if (g.note > best) best = g.note;
      if (g.note < worst) worst = g.note;
    });

    if (totalCoeff > 0) avg = avg / totalCoeff;
    if (grades.length === 0) { best = 0; worst = 0; }

    var stats =
      '<div class="stats-grid stats-grid-3">' +
        Components.statCard('Moyenne Globale', avg.toFixed(2), '🎯', '#00E5A0', 'Pondérée') +
        Components.statCard('Meilleure Note', best.toFixed(1), '🏆', '#FFB020', 'Excellent') +
        Components.statCard('Note la plus basse', grades.length > 0 ? worst.toFixed(1) : '-', '⚠️', '#FF5470', 'À améliorer') +
      '</div>';

    var gradesHtml = '';
    if (grades.length === 0) {
      gradesHtml = '<div style="padding:40px;text-align:center;color:#8B9EC7">Aucune note pour le moment.</div>';
    } else {
      grades.forEach(function (g, i) {
        var nc = g.note >= 16 ? '#00E5A0' : g.note >= 14 ? '#FFB020' : '#FF5470';
        gradesHtml +=
          '<div class="data-table-row fade-in-up stagger-' + Math.min(i+1, 8) + '" style="grid-template-columns:2fr 1fr 1fr 1fr">' +
            '<div style="font-weight:600;color:#EEF2FF;display:flex;align-items:center;gap:10px">' +
              '<div style="width:12px;height:12px;border-radius:3px;background:' + g.courseColor + '"></div>' +
              g.course +
            '</div>' +
            '<div style="text-align:center;color:#8B9EC7">Coeff ' + g.coeff + '</div>' +
            '<div style="text-align:center;color:#4A5A7A">' + (g.quizNote ? g.quizNote.toFixed(1) + ' (Quiz)' : '-') + '</div>' +
            '<div style="text-align:center">' +
              '<span style="font-size:16px;font-weight:800;color:' + nc + ';font-family:\'Syne\',sans-serif">' + g.note.toFixed(1) + '</span>' +
              '<span style="font-size:10px;color:#4A5A7A">/20</span>' +
            '</div>' +
          '</div>';
      });
    }

    return '<div class="page">' +
      '<div class="page-header">' +
        '<h2 style="margin:0;font-size:24px;font-family:\'Syne\',sans-serif;font-weight:800">Mes Notes & Résultats</h2>' +
        '<p style="margin:4px 0 0;font-size:14px;color:#8B9EC7">Suivez vos performances académiques</p>' +
      '</div>' +
      stats +
      '<div class="data-table">' +
        '<div class="data-table-header" style="grid-template-columns:2fr 1fr 1fr 1fr">' +
          '<div class="data-table-header-cell">Module</div>' +
          '<div class="data-table-header-cell" style="text-align:center">Coefficient</div>' +
          '<div class="data-table-header-cell" style="text-align:center">Note Quiz</div>' +
          '<div class="data-table-header-cell" style="text-align:center">Note Finale</div>' +
        '</div>' +
        gradesHtml +
      '</div>' +
    '</div>';
  }
};
