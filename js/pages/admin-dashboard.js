// ============================================================
// EduPlatform — Admin Dashboard + Users V2 — Ultra-Professional
// ============================================================
window.Pages = window.Pages || {};

window.Pages.adminDashboard = {
  render: function () {
    var data = App.dashboardData || {};
    var statsData = data.stats || {};
    var courses = data.courses || window.AppData.courses || [];

    var stats =
      '<div class="stats-grid stats-grid-4">' +
        Components.statCard('Étudiants', statsData.totalStudents || '0', '🎓', '#00CFFF', 'inscrits') +
        Components.statCard('Cours actifs', statsData.totalCourses || '0', '📚', '#FFB020', 'sur la plateforme') +
        Components.statCard('Formateurs', statsData.totalInstructors || '0', '👨‍🏫', '#00E5A0', 'actifs') +
        Components.statCard('Quiz complétés', statsData.totalQuiz || '0', '✅', '#A855F7', 'moy. ' + (statsData.avgQuizScore || '0') + '/20') +
      '</div>';

    // Course popularity
    var maxEnrolled = courses.length > 0 ? Math.max.apply(null, courses.map(function (c) { return c.enrolled; })) : 1;
    var popHtml = '';
    if (courses.length === 0) {
      popHtml = '<div style="color:#8B9EC7;text-align:center;padding:20px">Aucun cours disponible</div>';
    } else {
      courses.forEach(function (c, i) {
        var pct = Math.round((c.enrolled / maxEnrolled) * 100);
        popHtml +=
          '<div style="padding:16px 0;border-bottom:1px solid rgba(0,200,255,0.06)" class="fade-in-up stagger-' + Math.min(i+1,8) + '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">' +
            '<div style="display:flex;align-items:center;gap:10px">' +
              '<span style="font-size:20px">' + c.icon + '</span>' +
              '<span style="font-size:13px;font-weight:600;color:#EEF2FF">' + c.title + '</span>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:12px">' +
              '<span style="font-size:11px;color:#8B9EC7">⭐ ' + c.rating + '</span>' +
              '<span style="font-size:12px;color:' + c.color + ';font-weight:700;font-family:\'Syne\',sans-serif">' + c.enrolled + '</span>' +
            '</div>' +
          '</div>' +
          Components.progressBar(pct, c.color, 4) +
        '</div>';
      });
    }

    // Grade distribution
    var distData = [
      ['18-20', 'Excellent', '#00E5A0', 22],
      ['16-18', 'Très Bien', '#00CFFF', 35],
      ['14-16', 'Bien', '#FFB020', 28],
      ['12-14', 'Passable', '#A855F7', 11],
      ['<12', 'Insuffisant', '#FF5470', 4]
    ];
    var distHtml = '';
    distData.forEach(function (d) {
      distHtml +=
        '<div style="margin-bottom:16px">' +
          '<div style="display:flex;justify-content:space-between;margin-bottom:6px">' +
            '<span style="font-size:12px;display:flex;align-items:center;gap:6px"><span style="width:8px;height:8px;border-radius:50%;background:' + d[2] + ';display:inline-block"></span>' + d[0] + ' <span style="color:#4A5A7A">(' + d[1] + ')</span></span>' +
            '<span style="font-size:12px;font-weight:700;color:' + d[2] + '">' + d[3] + '%</span>' +
          '</div>' +
          Components.progressBar(d[3], d[2], 4) +
        '</div>';
    });

    // System status
    var systemHtml =
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:32px">' +
        '<div class="card" style="text-align:center;padding:20px">' +
          '<div style="width:12px;height:12px;border-radius:50%;background:#00E5A0;margin:0 auto 8px;box-shadow:0 0 8px rgba(0,229,160,0.4)"></div>' +
          '<div style="font-size:12px;font-weight:600;color:#EEF2FF">Serveur</div>' +
          '<div style="font-size:10px;color:#00E5A0;margin-top:2px">Opérationnel</div>' +
        '</div>' +
        '<div class="card" style="text-align:center;padding:20px">' +
          '<div style="width:12px;height:12px;border-radius:50%;background:#00E5A0;margin:0 auto 8px;box-shadow:0 0 8px rgba(0,229,160,0.4)"></div>' +
          '<div style="font-size:12px;font-weight:600;color:#EEF2FF">Base de données</div>' +
          '<div style="font-size:10px;color:#00E5A0;margin-top:2px">En ligne</div>' +
        '</div>' +
        '<div class="card" style="text-align:center;padding:20px">' +
          '<div style="width:12px;height:12px;border-radius:50%;background:#FFB020;margin:0 auto 8px;box-shadow:0 0 8px rgba(255,176,32,0.3)"></div>' +
          '<div style="font-size:12px;font-weight:600;color:#EEF2FF">Stockage</div>' +
          '<div style="font-size:10px;color:#FFB020;margin-top:2px">78% utilisé</div>' +
        '</div>' +
      '</div>';

    return '<div class="page">' +
      '<div class="page-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">' +
        '<div>' +
          '<h2 style="margin:0;font-size:24px;font-family:\'Syne\',sans-serif;font-weight:800">Administration</h2>' +
          '<p style="margin:4px 0 0;font-size:14px;color:#8B9EC7">EduPlatform · Année universitaire 2025-2026</p>' +
        '</div>' +
        '<div>' + Components.badge('Administrateur', '#A855F7', 'rgba(168,85,247,0.12)') + '</div>' +
      '</div>' +
      stats +

      '<h3 style="font-size:16px;margin:24px 0 16px;display:flex;align-items:center;gap:8px">📈 Inscriptions Mensuelles</h3>' +
      '<div class="card" style="padding:20px 24px;margin-bottom:24px;position:relative">' +
        '<svg viewBox="0 0 800 140" style="width:100%;height:100%;overflow:visible">' +
          '<defs>' +
            '<linearGradient id="adminChartGrad" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#A855F7" stop-opacity="0.3" />' +
              '<stop offset="100%" stop-color="#A855F7" stop-opacity="0" />' +
            '</linearGradient>' +
          '</defs>' +
          // Grid lines
          '<line x1="0" y1="30" x2="800" y2="30" stroke="rgba(255,255,255,0.05)" stroke-dasharray="4" />' +
          '<line x1="0" y1="75" x2="800" y2="75" stroke="rgba(255,255,255,0.05)" stroke-dasharray="4" />' +
          '<line x1="0" y1="120" x2="800" y2="120" stroke="rgba(255,255,255,0.1)" />' +
          // Area & Line
          '<path d="M0,90 L100,100 L200,60 L300,80 L400,40 L500,50 L600,20 L700,40 L800,10 L800,120 L0,120 Z" fill="url(#adminChartGrad)" />' +
          '<path d="M0,90 L100,100 L200,60 L300,80 L400,40 L500,50 L600,20 L700,40 L800,10" fill="none" stroke="#A855F7" stroke-width="3" style="filter:drop-shadow(0 4px 6px rgba(168,85,247,0.4))" class="progress-animate" />' +
          // Points
          '<circle cx="100" cy="100" r="4" fill="#0F1729" stroke="#A855F7" stroke-width="2" class="fade-in stagger-1" />' +
          '<circle cx="200" cy="60" r="4" fill="#0F1729" stroke="#A855F7" stroke-width="2" class="fade-in stagger-2" />' +
          '<circle cx="300" cy="80" r="4" fill="#0F1729" stroke="#A855F7" stroke-width="2" class="fade-in stagger-3" />' +
          '<circle cx="400" cy="40" r="4" fill="#0F1729" stroke="#A855F7" stroke-width="2" class="fade-in stagger-4" />' +
          '<circle cx="500" cy="50" r="4" fill="#0F1729" stroke="#A855F7" stroke-width="2" class="fade-in stagger-5" />' +
          '<circle cx="600" cy="20" r="4" fill="#0F1729" stroke="#A855F7" stroke-width="2" class="fade-in stagger-6" />' +
          '<circle cx="700" cy="40" r="4" fill="#0F1729" stroke="#A855F7" stroke-width="2" class="fade-in stagger-7" />' +
          '<circle cx="800" cy="10" r="6" fill="#A855F7" stroke="#0F1729" stroke-width="2" style="animation:pulse 2s infinite" class="fade-in stagger-8" />' +
        '</svg>' +
        '<div style="display:flex;justify-content:space-between;font-size:11px;color:#4A5A7A;margin-top:12px;font-weight:600;text-transform:uppercase">' +
          '<span>Juil</span><span>Août</span><span>Sept</span><span>Oct</span><span>Nov</span><span>Déc</span><span>Janv</span><span>Fév</span><span>Mars</span>' +
        '</div>' +
      '</div>' +

      '<div class="two-col">' +
        '<div>' +
          '<h3 style="font-size:16px;margin-bottom:16px;display:flex;align-items:center;gap:8px">📚 Popularité des cours <span style="font-size:12px;color:#4A5A7A;font-weight:400">' + courses.length + ' formations</span></h3>' +
          '<div class="card">' + popHtml + '</div>' +
        '</div>' +
        '<div>' +
          '<h3 style="font-size:16px;margin-bottom:16px;display:flex;align-items:center;gap:8px">📊 Distribution des notes</h3>' +
          '<div class="card">' + distHtml + '</div>' +
        '</div>' +
      '</div>' +

      '<h3 style="font-size:16px;margin-top:32px;margin-bottom:0;display:flex;align-items:center;gap:8px">🖥️ État du système</h3>' +
      systemHtml +
    '</div>';
  }
};

window.Pages.adminUsers = {
  render: function () {
    var usersList = window.AppData.students || [];

    var allUsers = [];
    var studentCount = 0;
    var instructorCount = 0;
    var adminCount = 0;

    usersList.forEach(function (u) {
      var roleName = 'Étudiant';
      var roleColor = '#00CFFF';
      if (u.role === 'instructor') { roleName = 'Formateur'; roleColor = '#FFB020'; instructorCount++; }
      else if (u.role === 'admin') { roleName = 'Admin'; roleColor = '#A855F7'; adminCount++; }
      else { studentCount++; }

      allUsers.push({ name: u.name, email: u.email, avatar: u.avatar, role: roleName, roleColor: roleColor, courses: u.course_count || 0, status: 'Actif', statusColor: '#00E5A0' });
    });

    var rowsHtml = '';
    if (allUsers.length === 0) {
      rowsHtml = '<div style="padding:20px;text-align:center;color:#4A5A7A;font-size:13px">Aucun utilisateur trouvé.</div>';
    } else {
      allUsers.forEach(function (u, i) {
        rowsHtml +=
          '<div class="data-table-row fade-in-up stagger-' + Math.min(i+1, 8) + '" style="grid-template-columns:2.5fr 1fr 0.8fr 0.8fr">' +
            '<div style="display:flex;align-items:center;gap:12px">' +
              Components.avatar(u.avatar, u.roleColor, 'sm') +
              '<div>' +
                '<div style="font-size:13px;font-weight:600;color:#EEF2FF">' + u.name + '</div>' +
                '<div style="font-size:11px;color:#4A5A7A">' + u.email + '</div>' +
              '</div>' +
            '</div>' +
            '<div>' + Components.badge(u.role, u.roleColor, u.roleColor + '15') + '</div>' +
            '<div style="font-size:13px;color:#8B9EC7;text-align:center">' + u.courses + '</div>' +
            '<div style="text-align:center">' + Components.badge(u.status, u.statusColor, u.statusColor + '15') + '</div>' +
          '</div>';
      });
    }

    return '<div class="page">' +
      '<div class="page-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">' +
        '<div>' +
          '<h2 style="margin:0;font-size:24px;font-family:\'Syne\',sans-serif;font-weight:800">Utilisateurs</h2>' +
          '<p style="margin:4px 0 0;font-size:14px;color:#8B9EC7">' + allUsers.length + ' comptes inscrits</p>' +
        '</div>' +
      '</div>' +

      '<div class="stats-grid stats-grid-3" style="margin-bottom:28px">' +
        Components.statCard('Étudiants', studentCount, '🎓', '#00CFFF', 'rôle principal') +
        Components.statCard('Formateurs', instructorCount, '👨‍🏫', '#FFB020', 'actifs') +
        Components.statCard('Admins', adminCount, '⚙️', '#A855F7', 'super-admin') +
      '</div>' +

      '<div class="data-table">' +
        '<div class="data-table-header" style="grid-template-columns:2.5fr 1fr 0.8fr 0.8fr">' +
          '<div class="data-table-header-cell">Utilisateur</div>' +
          '<div class="data-table-header-cell">Rôle</div>' +
          '<div class="data-table-header-cell" style="text-align:center">Cours</div>' +
          '<div class="data-table-header-cell" style="text-align:center">Statut</div>' +
        '</div>' +
        rowsHtml +
      '</div>' +
    '</div>';
  }
};
