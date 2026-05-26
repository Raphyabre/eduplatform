// ============================================================
// EduPlatform — Command Palette (Ctrl+K)
// ============================================================

window.CommandPalette = {
  isOpen: false,

  init: function() {
    var self = this;
    
    // Inject HTML
    var paletteHtml = 
      '<div id="cmd-palette-overlay" class="cmd-overlay" onclick="CommandPalette.close()"></div>' +
      '<div id="cmd-palette" class="cmd-palette">' +
        '<div class="cmd-header">' +
          '<span class="cmd-icon">🔍</span>' +
          '<input type="text" id="cmd-input" class="cmd-input" placeholder="Que voulez-vous faire ? (Naviguer, chercher...)" autocomplete="off" onkeyup="CommandPalette.handleInput(event)" />' +
          '<div class="cmd-shortcut">ESC</div>' +
        '</div>' +
        '<div id="cmd-results" class="cmd-results"></div>' +
        '<div class="cmd-footer">' +
          '<span>Utilisez <kbd>↑</kbd> <kbd>↓</kbd> pour naviguer, <kbd>Entrée</kbd> pour valider.</span>' +
        '</div>' +
      '</div>';
      
    var container = document.createElement('div');
    container.innerHTML = paletteHtml;
    document.body.appendChild(container);

    // Keyboard listener for Ctrl+K or Cmd+K
    document.addEventListener('keydown', function(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        self.toggle();
      }
      if (e.key === 'Escape' && self.isOpen) {
        self.close();
      }
      if (self.isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          self.navigateList(1);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          self.navigateList(-1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          self.executeSelected();
        }
      }
    });
  },

  toggle: function() {
    this.isOpen ? this.close() : this.open();
  },

  open: function() {
    if (!Auth.isLoggedIn()) return; // Only for logged in users
    this.isOpen = true;
    document.getElementById('cmd-palette-overlay').classList.add('active');
    var palette = document.getElementById('cmd-palette');
    palette.classList.add('active');
    
    var input = document.getElementById('cmd-input');
    input.value = '';
    input.focus();
    
    this.renderDefaultResults();
  },

  close: function() {
    this.isOpen = false;
    document.getElementById('cmd-palette-overlay').classList.remove('active');
    document.getElementById('cmd-palette').classList.remove('active');
  },

  renderDefaultResults: function() {
    var role = Auth.getRole();
    var results = [];
    
    if (role === 'student') {
      results = [
        { icon: '📊', title: 'Aller au Tableau de bord', action: function() { App.navigate('dashboard'); } },
        { icon: '📚', title: 'Parcourir mes cours', action: function() { App.navigate('courses'); } },
        { icon: '🎯', title: 'Voir mes notes', action: function() { App.navigate('grades'); } },
        { icon: '📅', title: 'Consulter mon planning', action: function() { App.navigate('schedule'); } },
        { icon: '⏻', title: 'Se déconnecter', action: function() { App.logout(); } }
      ];
    } else if (role === 'instructor') {
      results = [
        { icon: '👨‍🏫', title: 'Espace Formateur', action: function() { App.navigate('dashboard'); } },
        { icon: '➕', title: 'Créer un nouveau cours', action: function() { App.navigate('add-course'); } },
        { icon: '👥', title: 'Gérer mes étudiants', action: function() { App.navigate('students'); } }
      ];
    } else if (role === 'admin') {
      results = [
        { icon: '⚙️', title: 'Administration Globale', action: function() { App.navigate('dashboard'); } },
        { icon: '👥', title: 'Gérer les utilisateurs', action: function() { App.navigate('users'); } }
      ];
    }
    
    this.displayResults(results);
  },

  handleInput: function(e) {
    if (['ArrowUp', 'ArrowDown', 'Enter', 'Escape'].includes(e.key)) return;
    
    var val = e.target.value.toLowerCase();
    if (!val) {
      this.renderDefaultResults();
      return;
    }

    var courses = AppData.courses;
    var results = [];
    
    // Search courses
    courses.forEach(function(c) {
      if (c.title.toLowerCase().indexOf(val) > -1 || c.category.toLowerCase().indexOf(val) > -1) {
        results.push({
          icon: c.icon,
          title: 'Cours: ' + c.title,
          subtitle: c.instructor,
          action: function() { 
            App.navigate(Auth.getRole() === 'admin' ? 'all-courses' : (Auth.getRole() === 'instructor' ? 'my-courses' : 'courses'));
            setTimeout(function() { CoursesPage.selectCourse(c.id); }, 50);
          }
        });
      }
    });

    if (results.length === 0) {
      document.getElementById('cmd-results').innerHTML = '<div style="padding:30px;text-align:center;color:#4A5A7A;font-size:14px">Aucun résultat trouvé pour "' + val + '"</div>';
      return;
    }

    this.displayResults(results);
  },

  displayResults: function(results) {
    var html = '';
    var self = this;
    this.currentResults = results;
    this.selectedIndex = 0;
    
    results.forEach(function(r, i) {
      var selCls = i === 0 ? ' selected' : '';
      var subHtml = r.subtitle ? '<div class="cmd-item-sub">' + r.subtitle + '</div>' : '';
      html += '<div class="cmd-item' + selCls + '" id="cmd-item-' + i + '" onclick="CommandPalette.executeIndex(' + i + ')">' +
        '<div class="cmd-item-icon">' + r.icon + '</div>' +
        '<div>' +
          '<div class="cmd-item-title">' + r.title + '</div>' +
          subHtml +
        '</div>' +
      '</div>';
    });
    
    document.getElementById('cmd-results').innerHTML = html;
  },

  navigateList: function(dir) {
    if (!this.currentResults || this.currentResults.length === 0) return;
    
    var prev = document.getElementById('cmd-item-' + this.selectedIndex);
    if (prev) prev.classList.remove('selected');
    
    this.selectedIndex += dir;
    if (this.selectedIndex < 0) this.selectedIndex = this.currentResults.length - 1;
    if (this.selectedIndex >= this.currentResults.length) this.selectedIndex = 0;
    
    var next = document.getElementById('cmd-item-' + this.selectedIndex);
    if (next) {
      next.classList.add('selected');
      next.scrollIntoView({ block: 'nearest' });
    }
  },

  executeSelected: function() {
    if (!this.currentResults || this.currentResults.length === 0) return;
    this.executeIndex(this.selectedIndex);
  },

  executeIndex: function(i) {
    if (this.currentResults[i] && this.currentResults[i].action) {
      this.close();
      this.currentResults[i].action();
    }
  }
};

document.addEventListener('DOMContentLoaded', function() {
  CommandPalette.init();
});
