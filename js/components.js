// ============================================================
// EduPlatform — Reusable UI Components V2 — Ultra-Professional
// ============================================================
window.Components = {

  badge: function (text, color, bgColor) {
    var bg = bgColor || (color + '18');
    return '<span class="badge" style="background:' + bg + ';color:' + color + '">' + text + '</span>';
  },

  avatar: function (initials, color, size) {
    size = size || 'md';
    return '<div class="avatar avatar-' + size + '" style="background:' + color + '12;border-color:' + color + '30;color:' + color + '">' + initials + '</div>';
  },

  statCard: function (label, value, icon, color, sub) {
    return '<div class="stat-card" style="border-color:' + color + '15">' +
      '<div class="stat-card-icon">' + icon + '</div>' +
      '<div class="stat-card-label">' + label + '</div>' +
      '<div class="stat-card-value" style="color:' + color + '">' + value + '</div>' +
      '<div class="stat-card-sub">' + sub + '</div>' +
    '</div>';
  },

  progressBar: function (value, color, height) {
    height = height || 6;
    return '<div class="progress-bar" style="height:' + height + 'px">' +
      '<div class="progress-bar-fill" style="width:' + value + '%;background:linear-gradient(90deg,' + color + ',' + color + 'cc)"></div>' +
    '</div>';
  },

  button: function (text, opts) {
    opts = opts || {};
    var variant = opts.variant || 'primary';
    var cls = 'btn btn-' + variant + (opts.small ? ' btn-sm' : '') + (opts.large ? ' btn-lg' : '');
    var idAttr = opts.id ? ' id="' + opts.id + '"' : '';
    var onClickAttr = opts.onClick ? ' onclick="' + opts.onClick + '"' : '';
    return '<button class="' + cls + '"' + idAttr + onClickAttr + '>' + text + '</button>';
  },

  courseCard: function (course, onClickFn) {
    var clickAttr = onClickFn ? ' onclick="' + onClickFn + '(' + course.id + ')"' : '';

    var progressSection = '';
    if (course.progress > 0) {
      progressSection =
        '<div style="margin-top:auto;padding-top:14px">' +
          '<div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:11px">' +
            '<span style="color:#8B9EC7;font-weight:500">Progression</span>' +
            '<span style="color:' + course.color + ';font-weight:700">' + course.progress + '%</span>' +
          '</div>' +
          Components.progressBar(course.progress, course.color, 5) +
        '</div>';
    } else {
      progressSection =
        '<div style="margin-top:auto;padding-top:14px;display:flex;gap:16px;font-size:12px;color:#8B9EC7">' +
          '<span>⭐ ' + course.rating + '</span>' +
          '<span>👥 ' + course.enrolled + ' inscrits</span>' +
        '</div>';
    }

    return '<div class="course-card"' + clickAttr + '>' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px">' +
        '<div style="font-size:36px;line-height:1">' + course.icon + '</div>' +
        Components.badge(course.category, course.color) +
      '</div>' +
      '<h4 style="margin:0 0 6px;font-size:14.5px;color:#EEF2FF;line-height:1.4">' + course.title + '</h4>' +
      '<div style="font-size:12px;color:#4A5A7A;margin-bottom:4px">' + course.instructor + ' · ' + course.duration + ' · ' + course.level + '</div>' +
      progressSection +
    '</div>';
  },

  sidebar: function (role, currentView) {
    var navItems = {
      student: [
        { id:"dashboard", icon:"📊", label:"Tableau de bord" },
        { id:"courses",   icon:"📚", label:"Mes cours" },
        { id:"grades",    icon:"🎯", label:"Notes & résultats" },
        { id:"schedule",  icon:"📅", label:"Planning" }
      ],
      instructor: [
        { id:"dashboard",  icon:"📊", label:"Tableau de bord" },
        { id:"my-courses", icon:"📚", label:"Mes cours" },
        { id:"students",   icon:"👥", label:"Étudiants" },
        { id:"add-course", icon:"✚", label:"Nouveau cours" }
      ],
      admin: [
        { id:"dashboard",    icon:"📊", label:"Vue globale" },
        { id:"users",        icon:"👥", label:"Utilisateurs" },
        { id:"all-courses",  icon:"📚", label:"Tous les cours" },
        { id:"analytics",    icon:"📈", label:"Analytics" }
      ]
    };

    var items = navItems[role] || navItems.student;
    var user = window.Auth ? Auth.getUser() : { name: 'User', initials: 'U', roleLabel: role };
    var roleColor = window.Auth ? Auth.getRoleColor() : '#00CFFF';

    // Build nav items
    var navHtml = '';
    items.forEach(function (item, i) {
      var isActive = (item.id === currentView);
      var activeStyle = isActive
        ? ' style="color:' + roleColor + ';background:' + roleColor + '10;font-weight:600"'
        : '';
      var activeCls = isActive ? ' nav-item-active' : '';
      navHtml += '<div class="nav-item' + activeCls + '"' + activeStyle + ' onclick="App.navigate(\'' + item.id + '\')">' +
        '<span class="nav-item-icon">' + item.icon + '</span>' +
        '<span class="nav-item-label">' + item.label + '</span>' +
      '</div>';
    });

    // Section label
    var sectionLabel = role === 'student' ? 'ESPACE ÉTUDIANT' : role === 'instructor' ? 'ESPACE FORMATEUR' : 'ADMINISTRATION';

    return '<div class="sidebar">' +
      // Brand
      '<div class="sidebar-brand">' +
        '<div style="width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,rgba(0,207,255,0.15),rgba(168,85,247,0.1));display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">🎓</div>' +
        '<div>' +
          '<div style="font-family:\'Syne\',sans-serif;font-weight:800;color:#EEF2FF;font-size:16px;letter-spacing:-0.3px">EduPlatform</div>' +
          '<div style="font-size:10px;color:#4A5A7A;font-weight:600;letter-spacing:1px;margin-top:2px">LUS IABDCYS</div>' +
        '</div>' +
      '</div>' +

      // Section label
      '<div style="padding:20px 20px 8px;font-size:10px;font-family:\'Syne\',sans-serif;font-weight:700;color:' + roleColor + ';letter-spacing:1.5px;opacity:0.7">' + sectionLabel + '</div>' +

      // Navigation
      '<nav class="sidebar-nav">' + navHtml + '</nav>' +

      // Footer with user info
      '<div class="sidebar-footer">' +
        '<div onclick="App.navigate(\'profile\')" style="display:flex;align-items:center;gap:12px;flex:1;cursor:pointer;overflow:hidden" class="hover-bright" title="Mon Profil">' +
          Components.avatar(user ? user.initials : 'U', roleColor, 'sm') +
          '<div style="flex:1;min-width:0">' +
            '<div style="font-size:13px;font-weight:600;color:#EEF2FF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (user ? user.name : '') + '</div>' +
            '<div style="font-size:10px;color:' + roleColor + ';font-weight:700;text-transform:uppercase;font-family:\'Syne\',sans-serif;letter-spacing:0.5px;margin-top:1px">' + (user ? user.roleLabel : '') + '</div>' +
          '</div>' +
        '</div>' +
        '<button class="btn-icon" onclick="App.logout()" title="Déconnexion" data-tooltip="Déconnexion">⏻</button>' +
      '</div>' +
    '</div>';
  },

  dataTable: function (headers, rows, colTemplate) {
    var headerHtml = '';
    headers.forEach(function (h) {
      headerHtml += '<div class="data-table-header-cell">' + h + '</div>';
    });
    var rowsHtml = '';
    rows.forEach(function (row) {
      rowsHtml += '<div class="data-table-row" style="grid-template-columns:' + colTemplate + '">' + row + '</div>';
    });
    return '<div class="data-table">' +
      '<div class="data-table-header" style="grid-template-columns:' + colTemplate + '">' + headerHtml + '</div>' +
      '<div class="data-table-body">' + rowsHtml + '</div>' +
    '</div>';
  }
};
