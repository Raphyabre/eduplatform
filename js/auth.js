// ============================================================
// EduPlatform — Auth Module (Real API)
// ============================================================
window.Auth = {
  login: function (email, password, callback) {
    Api.post('/auth/login', { email: email, password: password })
      .then(function (data) {
        Api.setToken(data.token);
        sessionStorage.setItem('user', JSON.stringify(data.user));
        sessionStorage.setItem('role', data.user.role);
        callback(null, data.user);
      })
      .catch(function (err) {
        err.json().then(function(body) {
          callback(body.error || 'Erreur de connexion');
        }).catch(function() {
          callback('Erreur réseau');
        });
      });
  },

  register: function (name, email, password, role, callback) {
    Api.post('/auth/register', { name: name, email: email, password: password, role: role })
      .then(function (data) {
        Api.setToken(data.token);
        sessionStorage.setItem('user', JSON.stringify(data.user));
        sessionStorage.setItem('role', data.user.role);
        callback(null, data.user);
      })
      .catch(function (err) {
        err.json().then(function(body) {
          callback(body.error || "Erreur d'inscription");
        }).catch(function() {
          callback('Erreur réseau');
        });
      });
  },

  logout: function () {
    Api.clearToken();
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('role');
  },

  isLoggedIn: function () {
    return !!Api.getToken() && !!sessionStorage.getItem('role');
  },

  getRole: function () {
    return sessionStorage.getItem('role');
  },

  getUser: function () {
    var u = sessionStorage.getItem('user');
    if (!u) return null;
    var user = JSON.parse(u);
    var roleLabelMap = { student: 'Étudiant', instructor: 'Formateur', admin: 'Administrateur' };
    user.initials = user.avatar || user.name.split(' ').map(function(w){return w[0];}).join('').substring(0,2).toUpperCase();
    user.roleLabel = roleLabelMap[user.role] || user.role;
    return user;
  },

  getRoleColor: function () {
    var role = this.getRole();
    if (role === 'student') return '#00CFFF';
    if (role === 'instructor') return '#FFB020';
    if (role === 'admin') return '#A855F7';
    return '#00CFFF';
  }
};
