// ============================================================
// EduPlatform — Main Application Router (Real API)
// ============================================================

// Global data cache (loaded from API)
window.AppData = {
  courses: [],
  grades: [],
  scheduleEvents: [],
  students: [],
  categories: ['Tous','IA','Big Data','Sécurité','Web','Cloud','Blockchain'],
  quizQuestions: [
    { q:"Quel algorithme est utilisé pour entraîner un réseau de neurones ?", opts:["Gradient Descent","Quicksort","Dijkstra","RSA"], ans:0 },
    { q:"Que signifie 'overfitting' en Machine Learning ?", opts:["Sous-apprentissage","Sur-apprentissage sur données d'entraînement","Erreur de compilation","Manque de données"], ans:1 },
    { q:"Quel framework Python est le plus utilisé pour le Deep Learning ?", opts:["Django","Flask","TensorFlow/PyTorch","NumPy"], ans:2 },
    { q:"Qu'est-ce que la validation croisée (cross-validation) ?", opts:["Technique de régularisation","Méthode d'évaluation sur k sous-ensembles","Type de réseau de neurones","Algorithme de clustering"], ans:1 },
    { q:"Quelle métrique mesure la proportion de vrais positifs parmi les prédictions positives ?", opts:["Recall","Accuracy","Precision","F1-Score"], ans:2 }
  ]
};

window.App = {
  currentView: 'home',
  dashboardData: null,
  loading: false,

  init: function () {
    var self = this;
    if (Auth.isLoggedIn()) {
      this.currentView = 'dashboard';
      this.loadAppData(function() {
        self.render();
        self.hideLoader();
      });
    } else {
      this.currentView = 'home';
      // Load courses for public catalogue
      Api.get('/courses').then(function(data) {
        AppData.courses = data.courses;
        self.render();
        self.hideLoader();
      }).catch(function() {
        self.render();
        self.hideLoader();
      });
    }
  },

  hideLoader: function() {
    setTimeout(function() {
      var loader = document.getElementById('app-loader');
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(function() { loader.style.display = 'none'; }, 600);
      }
    }, 800);
  },

  // Load all data needed for the current user
  loadAppData: function(callback) {
    var self = this;
    var completed = 0;
    var total = 3; // courses, dashboard, schedule

    function check() {
      completed++;
      if (completed >= total && callback) callback();
    }

    // Courses
    Api.get('/courses').then(function(data) {
      AppData.courses = data.courses;
      check();
    }).catch(check);

    // Dashboard
    Api.get('/users/me/dashboard').then(function(data) {
      self.dashboardData = data;
      // Merge enrolled courses with progress
      if (data.courses) {
        data.courses.forEach(function(ec) {
          var existing = AppData.courses.find(function(c) { return c.id === ec.id; });
          if (existing) {
            existing.progress = ec.progress;
          }
        });
      }
      if (data.grades) {
        AppData.grades = data.grades;
      }
      if (data.user && data.user.role === 'admin') {
        total++;
        Api.get('/users').then(function(usersData) {
          AppData.students = usersData.users || [];
          check();
        }).catch(check);
      }
      check();
    }).catch(check);

    // Schedule
    Api.get('/schedule').then(function(data) {
      AppData.scheduleEvents = data.events;
      check();
    }).catch(check);
  },

  navigate: function (view) {
    var self = this;
    if (view !== 'courses' && view !== 'my-courses' && view !== 'all-courses') {
      if (window.CoursesPage) CoursesPage.selectedCourse = null;
    }

    this.currentView = view;

    if (view === 'login-page') {
      Auth.logout();
      this.dashboardData = null;
    }

    // Reload data if switching to dashboard
    if (view === 'dashboard' && Auth.isLoggedIn()) {
      this.loadAppData(function() { self.render(); });
      return;
    }

    this.render();
    var main = document.getElementById('main-content');
    if (main) main.scrollTop = 0;
    window.scrollTo(0, 0);
  },

  startQuiz: function (courseId) {
    if (window.QuizPage) {
      QuizPage.start(courseId);
      this.currentView = 'quiz';
      this.render();
    }
  },

  logout: function () {
    Auth.logout();
    this.dashboardData = null;
    if (window.CoursesPage) {
      CoursesPage.selectedCourse = null;
      CoursesPage.currentFilter = 'Tous';
    }
    this.navigate('home');
  },

  toggleMobileMenu: function () {
    var sidebar = document.querySelector('.sidebar');
    var overlay = document.querySelector('.sidebar-overlay');
    if (sidebar) sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('open');
  },

  closeMobileMenu: function () {
    var sidebar = document.querySelector('.sidebar');
    var overlay = document.querySelector('.sidebar-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
  },

  render: function () {
    var app = document.getElementById('app');
    if (!app) return;

    var role = Auth.getRole();
    var view = this.currentView;

    // Public pages
    if (!role || ['home', 'about', 'contact', 'login-page'].includes(view)) {
      if (view === 'login-page' || (!role && !['home', 'about', 'contact'].includes(view))) {
        app.innerHTML = Pages.login.render();
        return;
      }
      if (Pages[view]) {
        app.innerHTML = Pages[view].render();
      } else {
        app.innerHTML = Pages.home.render();
      }
      return;
    }

    // Authenticated pages
    var pageContent = '';

    if (view === 'profile') {
      pageContent = window.Pages.profile ? Pages.profile.render() : '<div class="page">Chargement...</div>';
    } else if (role === 'student') {
      switch (view) {
        case 'dashboard': pageContent = Pages.studentDashboard.render(); break;
        case 'courses':
          pageContent = CoursesPage.selectedCourse
            ? CoursesPage.renderDetail(CoursesPage.selectedCourse)
            : Pages.courses.render();
          break;
        case 'grades':    pageContent = Pages.grades.render(); break;
        case 'schedule':  pageContent = Pages.schedule.render(); break;
        case 'quiz':      pageContent = Pages.quiz.render(); break;
        default:          pageContent = Pages.studentDashboard.render();
      }
    } else if (role === 'instructor') {
      switch (view) {
        case 'dashboard': pageContent = Pages.instructorDashboard.render(); break;
        case 'my-courses':
          pageContent = CoursesPage.selectedCourse
            ? CoursesPage.renderDetail(CoursesPage.selectedCourse)
            : Pages.courses.render();
          break;
        case 'students':   pageContent = Pages.instructorDashboard.render(); break;
        case 'add-course': pageContent = Pages.addCourse.render(); break;
        case 'quiz':       pageContent = Pages.quiz.render(); break;
        default:           pageContent = Pages.instructorDashboard.render();
      }
    } else if (role === 'admin') {
      switch (view) {
        case 'dashboard': pageContent = Pages.adminDashboard.render(); break;
        case 'users':     pageContent = Pages.adminUsers ? Pages.adminUsers.render() : ''; break;
        case 'all-courses':
          pageContent = CoursesPage.selectedCourse
            ? CoursesPage.renderDetail(CoursesPage.selectedCourse)
            : Pages.courses.render();
          break;
        case 'analytics': pageContent = Pages.adminDashboard.render(); break;
        case 'quiz':      pageContent = Pages.quiz.render(); break;
        default:          pageContent = Pages.adminDashboard.render();
      }
    }

    var user = Auth.getUser();
    var roleColor = Auth.getRoleColor();

    app.innerHTML =
      '<div class="app-layout">' +
        '<div class="sidebar-overlay" onclick="App.closeMobileMenu()"></div>' +
        Components.sidebar(role, view) +
        '<div style="flex:1;display:flex;flex-direction:column;overflow:hidden">' +
          '<div class="mobile-header">' +
            '<button class="mobile-menu-btn" onclick="App.toggleMobileMenu()">☰</button>' +
            '<div style="display:flex;align-items:center;gap:8px">' +
              '<span style="font-size:16px">🎓</span>' +
              '<span style="font-family:\'Syne\',sans-serif;font-weight:700;font-size:14px">EduPlatform</span>' +
            '</div>' +
            '<div onclick="App.navigate(\'profile\')" style="cursor:pointer" class="hover-scale" title="Mon Profil">' +
              Components.avatar(user ? user.initials : 'U', roleColor, 'sm') +
            '</div>' +
          '</div>' +
          '<main class="main-content" id="main-content">' +
            pageContent +
          '</main>' +
        '</div>' +
      '</div>';
  }
};

document.addEventListener('DOMContentLoaded', function () {
  App.init();
});
