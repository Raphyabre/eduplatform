// ============================================================
// EduPlatform — Login Page (Real API)
// ============================================================
window.Pages = window.Pages || {};

window.Pages.login = {
  render: function () {
    var roles = [
      { role:'student', icon:'🎓', label:'Étudiant', desc:'Accédez à vos cours et résultats', color:'#00CFFF', email:'h.elidrissi@etu.ibntofail.ac.ma' },
      { role:'instructor', icon:'👨‍🏫', label:'Formateur', desc:'Gérez vos cours et étudiants', color:'#FFB020', email:'tkatek@ibntofail.ac.ma' },
      { role:'admin', icon:'⚙️', label:'Admin', desc:'Administrez la plateforme', color:'#A855F7', email:'admin@ibntofail.ac.ma' }
    ];

    var cardsHtml = '';
    roles.forEach(function (r) {
      cardsHtml +=
        '<div class="login-role-card" style="border-color:' + r.color + '15;cursor:pointer" onclick="LoginPage.quickLogin(\'' + r.email + '\')">' +
          '<div style="width:56px;height:56px;border-radius:16px;background:' + r.color + '12;display:flex;align-items:center;justify-content:center;font-size:28px;margin-bottom:14px;border:1px solid ' + r.color + '25">' + r.icon + '</div>' +
          '<div style="font-size:15px;font-weight:700;color:#EEF2FF;margin-bottom:4px">' + r.label + '</div>' +
          '<div style="font-size:11px;color:#8B9EC7">' + r.desc + '</div>' +
        '</div>';
    });

    return '<div class="login-page">' +
      '<div class="login-bg-grid"></div>' +
      '<div class="login-container">' +
        '<div style="text-align:center;margin-bottom:36px">' +
          '<div style="font-size:48px;margin-bottom:16px">🎓</div>' +
          '<h1 style="font-size:28px;font-family:\'Syne\',sans-serif;font-weight:800;margin:0 0 8px">Connexion</h1>' +
          '<p style="color:#8B9EC7;font-size:14px;margin:0">EduPlatform — Plateforme E-Learning</p>' +
        '</div>' +

        '<div id="login-error" style="display:none;margin-bottom:16px;padding:12px 16px;border-radius:12px;background:rgba(255,84,112,0.1);border:1px solid rgba(255,84,112,0.2);color:#FF5470;font-size:13px"></div>' +

        '<div class="form-group">' +
          '<label class="form-label">Email</label>' +
          '<input type="email" id="login-email" class="form-input" placeholder="votre.email@ibntofail.ac.ma" />' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">Mot de passe</label>' +
          '<input type="password" id="login-password" class="form-input" placeholder="Entrez votre mot de passe" />' +
        '</div>' +

        '<div style="margin-top:24px">' +
          Components.button('Se connecter →', { variant: 'primary', large: true, onClick: 'LoginPage.submit()', id: 'login-btn' }) +
        '</div>' +

        '<div style="margin-top:32px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.05)">' +
          '<div style="font-size:11px;color:#4A5A7A;text-align:center;margin-bottom:16px;font-weight:600;text-transform:uppercase;letter-spacing:1px">Accès rapide (démo)</div>' +
          '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">' +
            cardsHtml +
          '</div>' +
        '</div>' +

        '<div style="margin-top:24px;text-align:center">' +
          '<a href="#" onclick="App.navigate(\'home\');return false" style="font-size:13px;color:#8B9EC7;text-decoration:none">← Retour à l\'accueil</a>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
};

window.LoginPage = {
  submit: function () {
    var email = document.getElementById('login-email').value.trim();
    var password = document.getElementById('login-password').value;
    var errorEl = document.getElementById('login-error');
    var btnEl = document.getElementById('login-btn');

    if (!email || !password) {
      errorEl.textContent = 'Veuillez remplir tous les champs.';
      errorEl.style.display = 'block';
      return;
    }

    if (btnEl) btnEl.textContent = 'Connexion en cours...';
    errorEl.style.display = 'none';

    Auth.login(email, password, function(err, user) {
      if (err) {
        errorEl.textContent = err;
        errorEl.style.display = 'block';
        if (btnEl) btnEl.textContent = 'Se connecter →';
        return;
      }
      // Success — reload all data and go to dashboard
      App.currentView = 'dashboard';
      App.loadAppData(function() {
        App.render();
      });
    });
  },

  quickLogin: function (email) {
    document.getElementById('login-email').value = email;
    document.getElementById('login-password').value = 'password123';
    this.submit();
  }
};
