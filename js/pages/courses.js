// ============================================================
// EduPlatform — Courses Page V3 — Ultimate Search & Filter
// ============================================================
window.Pages = window.Pages || {};

window.Pages.courses = {
  render: function () {
    var courses = window.AppData.courses || [];
    var categories = window.AppData.categories || ['Tous'];
    var currentFilter = window.CoursesPage.currentFilter || 'Tous';
    var levelFilter = CoursesPage.currentLevel || 'Tous';
    var searchStr = (CoursesPage.currentSearch || '').toLowerCase();
    var user = Auth.getUser();
    var role = Auth.getRole();

    var title = role === 'instructor' ? 'Mes Cours' : role === 'admin' ? 'Tous les Cours' : 'Catalogue des Cours';
    var subtitle = role === 'instructor' ? 'Gérez vos formations' : role === 'admin' ? 'Supervision globale' : 'Explorez et inscrivez-vous à de nouvelles formations';

    // Advanced filtering
    var filtered = courses.filter(function (c) {
      var matchCat = currentFilter === 'Tous' ? true : c.category === currentFilter;
      var matchLevel = levelFilter === 'Tous' ? true : c.level === levelFilter;
      var matchSearch = searchStr === '' ? true : (c.title.toLowerCase().indexOf(searchStr) > -1 || (c.description || '').toLowerCase().indexOf(searchStr) > -1);
      return matchCat && matchLevel && matchSearch;
    });

    // Category Tabs
    var filterHtml = '';
    categories.forEach(function (cat) {
      var activeClass = cat === currentFilter ? ' active' : '';
      var activeStyle = cat === currentFilter ? ' style="border-color:#00CFFF;background:rgba(0,207,255,0.12);color:#00CFFF"' : '';
      filterHtml += '<button class="filter-btn' + activeClass + '"' + activeStyle + ' onclick="CoursesPage.filterCourses(\'' + cat + '\')">' + cat + '</button>';
    });

    // Courses grid
    var coursesHtml = '';
    if (filtered.length === 0) {
      coursesHtml = '<div style="grid-column:1/-1;text-align:center;padding:60px 20px">' +
        '<div style="font-size:48px;margin-bottom:16px;opacity:0.5">🔍</div>' +
        '<h3 style="color:#EEF2FF;margin-bottom:8px">Aucun cours trouvé</h3>' +
        '<p style="color:#8B9EC7;font-size:14px">Essayez de modifier vos filtres ou votre recherche.</p>' +
      '</div>';
    } else {
      filtered.forEach(function (c, i) {
        // Add stagger animation manually to inject into string
        var html = Components.courseCard(c, 'CoursesPage.selectCourse');
        html = html.replace('class="course-card"', 'class="course-card fade-in-up stagger-' + Math.min(i+1, 8) + '"');
        coursesHtml += html;
      });
    }

    return '<div class="page">' +
      '<div class="page-header">' +
        '<h2 style="margin:0;font-size:24px;font-family:\'Syne\',sans-serif;font-weight:800">' + title + '</h2>' +
        '<p style="margin:4px 0 0;font-size:14px;color:#8B9EC7">' + subtitle + '</p>' +
      '</div>' +

        '<div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:20px">' +
          // Search Bar
          '<div style="position:relative;flex:1;min-width:280px;max-width:360px">' +
            '<span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:14px;opacity:0.5">🔍</span>' +
            '<input type="text" id="course-search-input" class="input" placeholder="Rechercher un cours, un mot-clé..." value="' + searchStr + '" onkeyup="CoursesPage.search(this.value)" style="padding-left:38px;border-radius:100px;background:var(--card);box-shadow:inset 0 2px 6px rgba(0,0,0,0.2)" />' +
          '</div>' +
        '</div>' +

        // Filters bar
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;margin-top:28px;padding:16px;background:var(--card);border:1px solid var(--border);border-radius:18px">' +
          '<div class="filter-bar">' + filterHtml + '</div>' +
          '<div style="display:flex;align-items:center;gap:10px">' +
            '<span style="font-size:12px;color:#8B9EC7;font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Niveau :</span>' +
            '<select class="form-select" style="width:140px;padding:8px 32px 8px 12px;font-size:13px;border-radius:100px;background:var(--bg-2)" onchange="CoursesPage.filterLevel(this.value)">' +
              '<option value="Tous"' + (levelFilter==='Tous'?' selected':'') + '>Tous les niveaux</option>' +
              '<option value="Débutant"' + (levelFilter==='Débutant'?' selected':'') + '>Débutant</option>' +
              '<option value="Intermédiaire"' + (levelFilter==='Intermédiaire'?' selected':'') + '>Intermédiaire</option>' +
              '<option value="Avancé"' + (levelFilter==='Avancé'?' selected':'') + '>Avancé</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
      '<div class="courses-grid">' + coursesHtml + '</div>' +
    '</div>';
  }
};

window.CoursesPage = {
  currentFilter: 'Tous',
  currentLevel: 'Tous',
  currentSearch: '',
  selectedCourse: null,
  currentTab: 'overview',
  searchTimeout: null,

  filterCourses: function (category) {
    this.currentFilter = category;
    this.selectedCourse = null;
    App.render();
  },

  filterLevel: function (level) {
    this.currentLevel = level;
    App.render();
  },

  search: function (val) {
    var self = this;
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(function() {
      self.currentSearch = val;
      App.render();
      // Keep focus on input
      setTimeout(function() {
        var input = document.getElementById('course-search-input');
        if (input) {
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        }
      }, 10);
    }, 300);
  },

  selectCourse: function (courseId) {
    var course = AppData.courses.find(function (c) { return c.id === courseId; });
    if (course) {
      this.selectedCourse = course;
      App.render();
    }
  },

  goBack: function () {
    this.selectedCourse = null;
    App.render();
  },

  startQuiz: function (courseId) {
    App.startQuiz(courseId);
  },

  switchTab: function (tab) {
    this.currentTab = tab;
    var tabContent = document.getElementById('course-tab-content');
    if (tabContent) {
      tabContent.innerHTML = this._renderTabContent(this.selectedCourse, tab);
    }
    var btns = document.querySelectorAll('.tab-btn');
    btns.forEach(function (btn) {
      btn.classList.remove('active');
      btn.style.borderColor = '';
      btn.style.background = '';
      btn.style.color = '';
    });
    var activeBtn = document.querySelector('.tab-btn[data-tab="' + tab + '"]');
    if (activeBtn && this.selectedCourse) {
      activeBtn.classList.add('active');
      activeBtn.style.borderColor = this.selectedCourse.color;
      activeBtn.style.background = this.selectedCourse.color + '15';
      activeBtn.style.color = this.selectedCourse.color;
    }
  },

  renderDetail: function (course) {
    // Inject the same code as before but let's copy it here to ensure it works
    this.currentTab = 'overview';
    var progressHtml = '';
    if (course.progress > 0) {
      progressHtml = '<div style="margin-bottom:14px">' +
        '<div style="font-size:28px;font-weight:800;color:' + course.color + ';font-family:\'Syne\',sans-serif">' + course.progress + '%</div>' +
        '<div style="font-size:11px;color:#8B9EC7">complété</div>' +
      '</div>';
    }

    var quizBtn = course.hasQuiz ? Components.button('Lancer le quiz →', { variant: 'primary', onClick: 'CoursesPage.startQuiz(' + course.id + ')' }) : '';

    var tabsHtml = '<div class="tab-bar">';
    var tabs = [
      { id: 'overview', label: 'Aperçu' },
      { id: 'modules', label: 'Modules' },
      { id: 'resources', label: 'Ressources' }
    ];
    tabs.forEach(function (t) {
      var activeStyle = t.id === 'overview'
        ? ' style="border-color:' + course.color + ';background:' + course.color + '15;color:' + course.color + '"'
        : '';
      var activeClass = t.id === 'overview' ? ' active' : '';
      tabsHtml += '<button class="tab-btn' + activeClass + '" data-tab="' + t.id + '"' + activeStyle + ' onclick="CoursesPage.switchTab(\'' + t.id + '\')">' + t.label + '</button>';
    });
    tabsHtml += '</div>';

    var progressBarHtml = course.progress > 0
      ? '<div style="margin-top:18px">' + Components.progressBar(course.progress, course.color, 8) + '</div>'
      : '';

    return '<div class="page slide-in-right">' +
      '<button class="btn btn-ghost btn-sm" onclick="CoursesPage.goBack()" style="margin-bottom:20px;border-radius:100px;padding:8px 16px">← Retour au catalogue</button>' +
      '<div class="course-detail-hero">' +
        '<div class="course-detail-glow" style="background:radial-gradient(circle,' + course.color + '15,transparent 70%)"></div>' +
        '<div class="course-detail-content">' +
          '<div class="course-detail-icon" style="background:' + course.color + '15;width:80px;height:80px;display:flex;align-items:center;justify-content:center;border-radius:24px;border:1px solid ' + course.color + '30">' + course.icon + '</div>' +
          '<div class="course-detail-info">' +
            '<div class="course-detail-badges">' +
              Components.badge(course.category, course.color) +
              Components.badge(course.level, '#8B9EC7', '#0F1729') +
              Components.badge(course.modules + ' modules', '#00E5A0', 'rgba(0,229,160,0.12)') +
            '</div>' +
            '<h2 style="font-size:26px;margin:0 0 10px;font-family:\'Syne\',sans-serif;font-weight:800">' + course.title + '</h2>' +
            '<p style="color:#8B9EC7;font-size:15px;margin:0 0 18px;line-height:1.6">' + course.description + '</p>' +
            '<div class="course-detail-meta" style="background:rgba(0,0,0,0.2);padding:10px 16px;border-radius:12px;display:inline-flex">' +
              '<span>👨‍🏫 <strong style="color:#EEF2FF">' + course.instructor + '</strong></span>' +
              '<span>⏱️ ' + course.duration + '</span>' +
              '<span>⭐ <strong style="color:#FFB020">' + course.rating + '</strong>/5</span>' +
              '<span>👥 ' + course.enrolled + ' étudiants</span>' +
            '</div>' +
          '</div>' +
          '<div class="course-detail-aside" style="background:rgba(0,0,0,0.2);padding:20px;border-radius:16px;border:1px solid rgba(255,255,255,0.05)">' +
            progressHtml + quizBtn +
          '</div>' +
        '</div>' +
        progressBarHtml +
      '</div>' +
      tabsHtml +
      '<div id="course-tab-content" class="fade-in">' + this._renderTabContent(course, 'overview') + '</div>' +
    '</div>';
  },

  _renderTabContent: function (course, tab) {
    var moduleNames = [
      "Introduction et fondamentaux", "Concepts clés et théorie", "Installation et environnement",
      "Premiers exercices pratiques", "Algorithmes avancés", "Projet intermédiaire",
      "Optimisation et bonnes pratiques", "Cas d'usage réels", "Sécurité et robustesse",
      "Architecture et déploiement", "Tests et validation", "Projet final"
    ];

    if (tab === 'overview') {
      return '<div class="card" style="padding:32px">' +
        '<h3 style="font-size:18px;margin-bottom:16px;font-family:\'Syne\',sans-serif">Objectifs du cours</h3>' +
        '<p style="color:#8B9EC7;font-size:15px;line-height:1.8">' + course.description + ' Ce cours intensif couvre les fondements théoriques et pratiques, avec des exercices réels et des projets concrets pour valider vos acquis.</p>' +
        '<ul style="margin-top:20px;display:grid;gap:12px;grid-template-columns:1fr 1fr">' +
          '<li style="display:flex;align-items:center;gap:10px;color:#EEF2FF"><span style="color:' + course.color + '">✓</span> Maîtriser les concepts de base</li>' +
          '<li style="display:flex;align-items:center;gap:10px;color:#EEF2FF"><span style="color:' + course.color + '">✓</span> Développer des projets concrets</li>' +
          '<li style="display:flex;align-items:center;gap:10px;color:#EEF2FF"><span style="color:' + course.color + '">✓</span> Optimiser les performances</li>' +
          '<li style="display:flex;align-items:center;gap:10px;color:#EEF2FF"><span style="color:' + course.color + '">✓</span> Préparation à la certification</li>' +
        '</ul>' +
      '</div>';
    }

    if (tab === 'modules') {
      var html = '<div class="module-list">';
      var completedCount = Math.floor(course.modules * (course.progress / 100));
      for (var i = 0; i < course.modules; i++) {
        var done = i < completedCount;
        var name = moduleNames[i] || ('Module ' + (i + 1));
        var durations = ['2h00', '1h30', '3h00', '2h30', '1h00', '2h00'];
        var dur = durations[i % durations.length];
        var checkStyle = done
          ? 'background:' + course.color + '20;border-color:' + course.color + ';color:' + course.color + ';box-shadow:0 0 10px ' + course.color + '30'
          : 'background:var(--bg-2);border-color:rgba(255,255,255,0.1);color:#4A5A7A';

        html += '<div class="module-item fade-in-up stagger-' + Math.min(i+1, 8) + ' hover-lift" style="cursor:pointer;' + (done ? 'border-color:' + course.color + '30' : '') + '" onclick="CoursesPage.openVideoModal(\'' + name.replace(/'/g, "\\'") + '\')">' +
          '<div class="module-check" style="' + checkStyle + '">' + (done ? '✓' : '<span style="font-size:10px">▶</span>') + '</div>' +
          '<div class="module-title" style="color:' + (done ? '#EEF2FF' : '#EEF2FF') + '">' + name + '</div>' +
          '<div class="module-duration" style="background:rgba(0,0,0,0.2);padding:4px 10px;border-radius:10px">' + dur + '</div>' +
          (done ? Components.badge('Terminé', course.color, course.color + '15') : '') +
        '</div>';
      }
      html += '</div>';
      return html;
    }

    if (tab === 'resources') {
      var resources = [
        { name: 'Slides du cours complet (PDF)', icon: '📄', size: '4.2 MB' },
        { name: 'Exercices pratiques corrigés (ZIP)', icon: '🗜️', size: '12 MB' },
        { name: "Jeu de données d'entraînement (CSV)", icon: '📊', size: '45 MB' },
        { name: 'Documentation officielle (PDF)', icon: '📖', size: '2.1 MB' }
      ];
      var html = '<div class="resource-list">';
      resources.forEach(function (r, i) {
        html += '<div class="resource-item fade-in-up stagger-' + Math.min(i+1, 5) + '">' +
          '<div style="display:flex;align-items:center;gap:16px">' +
            '<div style="width:48px;height:48px;border-radius:12px;background:rgba(255,255,255,0.03);display:flex;align-items:center;justify-content:center;font-size:24px">' + r.icon + '</div>' +
            '<div>' +
              '<div style="font-size:14px;font-weight:600;color:#EEF2FF">' + r.name + '</div>' +
              '<div style="font-size:11px;color:#8B9EC7;margin-top:2px">' + r.size + '</div>' +
            '</div>' +
          '</div>' +
          Components.button('Télécharger ↓', { variant: 'ghost', small: true }) +
        '</div>';
      });
      html += '</div>';
      return html;
    }

    return '';
  },

  openVideoModal: function(moduleName) {
    var overlay = document.createElement('div');
    overlay.id = 'video-modal-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(6,12,26,0.9);backdrop-filter:blur(10px);z-index:99999;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity 0.3s ease';
    
    var modal = document.createElement('div');
    modal.style.cssText = 'width:90%;max-width:1000px;background:#0F1729;border:1px solid rgba(255,255,255,0.1);border-radius:24px;overflow:hidden;transform:scale(0.95);transition:transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);box-shadow:0 30px 60px rgba(0,0,0,0.6)';
    
    modal.innerHTML = 
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:20px 24px;border-bottom:1px solid rgba(255,255,255,0.05);background:rgba(0,0,0,0.2)">' +
        '<div style="font-family:\'Syne\',sans-serif;font-weight:700;color:#EEF2FF;font-size:18px">' + moduleName + '</div>' +
        '<button onclick="document.getElementById(\'video-modal-overlay\').remove()" style="background:transparent;border:none;color:#8B9EC7;font-size:24px;cursor:pointer;line-height:1">&times;</button>' +
      '</div>' +
      '<div style="position:relative;width:100%;padding-top:56.25%;background:#000">' +
        // Simulated Video Player
        '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at center, #1a2235 0%, #000 100%)">' +
          '<div style="width:80px;height:80px;border-radius:50%;background:rgba(0,207,255,0.2);display:flex;align-items:center;justify-content:center;cursor:pointer;animation:pulse 2s infinite">' +
            '<div style="width:60px;height:60px;border-radius:50%;background:#00CFFF;display:flex;align-items:center;justify-content:center;color:#0F1729;font-size:24px;padding-left:4px;box-shadow:0 0 30px rgba(0,207,255,0.4)">▶</div>' +
          '</div>' +
        '</div>' +
        // Video Controls
        '<div style="position:absolute;bottom:0;left:0;right:0;padding:20px;background:linear-gradient(transparent, rgba(0,0,0,0.8));display:flex;align-items:center;gap:16px">' +
          '<div style="color:#FFF;font-size:18px;cursor:pointer">▶</div>' +
          '<div style="flex:1;height:4px;background:rgba(255,255,255,0.2);border-radius:2px;cursor:pointer"><div style="width:30%;height:100%;background:#00CFFF;border-radius:2px"></div></div>' +
          '<div style="color:#FFF;font-size:12px;font-family:monospace">02:14 / 45:00</div>' +
          '<div style="color:#FFF;font-size:16px;cursor:pointer">⚙️</div>' +
          '<div style="color:#FFF;font-size:16px;cursor:pointer">🔲</div>' +
        '</div>' +
      '</div>' +
      '<div style="padding:24px;display:flex;justify-content:space-between;align-items:center">' +
        '<div style="display:flex;gap:12px">' +
          Components.button('👍 Utile', { variant: 'ghost', small: true }) +
          Components.button('📝 Prendre des notes', { variant: 'ghost', small: true }) +
        '</div>' +
        Components.button('Module Suivant →', { variant: 'primary' }) +
      '</div>';
      
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    // Animate In
    setTimeout(function() {
      overlay.style.opacity = '1';
      modal.style.transform = 'scale(1)';
    }, 50);
  }
};
