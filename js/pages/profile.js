// ============================================================
// EduPlatform — Profile Page (Real API)
// ============================================================
window.Pages = window.Pages || {};

window.Pages.profile = {
  render: function () {
    var user = Auth.getUser();
    var role = Auth.getRole();
    var roleColor = Auth.getRoleColor();
    var roleName = role === 'student' ? 'Étudiant' : (role === 'instructor' ? 'Formateur' : 'Administrateur');

    return '<div class="page slide-in-right">' +
      '<div class="page-header">' +
        '<h2 style="margin:0;font-size:26px;font-family:\'Syne\',sans-serif;font-weight:800">Mon Profil</h2>' +
        '<p style="margin:6px 0 0;font-size:14px;color:#8B9EC7">Gérez vos paramètres et vos informations personnelles.</p>' +
      '</div>' +

      '<div class="two-col" style="grid-template-columns: 1fr 2fr;">' +
        '<div>' +
          '<div class="card" style="text-align:center;padding:32px 24px">' +
            '<div style="width:96px;height:96px;border-radius:24px;background:' + roleColor + '15;color:' + roleColor + ';font-size:36px;font-weight:800;font-family:\'Syne\',sans-serif;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;border:1px solid ' + roleColor + '30;box-shadow:0 10px 20px rgba(0,0,0,0.2)">' + user.initials + '</div>' +
            '<h3 style="font-size:20px;margin:0 0 4px;font-weight:700;color:#EEF2FF">' + user.name + '</h3>' +
            '<p style="margin:0 0 16px;font-size:13px;color:#8B9EC7">' + user.email + '</p>' +
            Components.badge(roleName, roleColor, roleColor + '15') +
            '<div style="margin-top:24px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.05)">' +
              '<button class="btn btn-ghost" style="width:100%;justify-content:center;color:#FF5470" onclick="App.logout()">Se déconnecter</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div style="display:grid;gap:20px">' +
          '<div class="card">' +
            '<h3 style="font-size:16px;margin-bottom:20px;display:flex;align-items:center;gap:8px">⚙️ Paramètres généraux</h3>' +
            
            '<div style="display:flex;justify-content:space-between;align-items:center;padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.05)">' +
              '<div>' +
                '<div style="font-size:14px;font-weight:500;color:#EEF2FF">Mode Sombre</div>' +
                '<div style="font-size:12px;color:#8B9EC7;margin-top:4px">Interface optimisée pour la fatigue visuelle</div>' +
              '</div>' +
              '<div onclick="ProfilePage.toggle(this)" data-active="true" style="width:40px;height:24px;border-radius:12px;background:' + roleColor + ';position:relative;cursor:pointer;transition:background 0.3s">' +
                '<div style="width:20px;height:20px;border-radius:50%;background:#FFF;position:absolute;top:2px;right:2px;box-shadow:0 2px 4px rgba(0,0,0,0.2);transition:right 0.3s"></div>' +
              '</div>' +
            '</div>' +

            '<div style="display:flex;justify-content:space-between;align-items:center;padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.05)">' +
              '<div>' +
                '<div style="font-size:14px;font-weight:500;color:#EEF2FF">Notifications Push</div>' +
                '<div style="font-size:12px;color:#8B9EC7;margin-top:4px">Recevez des alertes sur vos notes et rappels</div>' +
              '</div>' +
              '<div onclick="ProfilePage.toggle(this)" data-active="true" style="width:40px;height:24px;border-radius:12px;background:' + roleColor + ';position:relative;cursor:pointer;transition:background 0.3s">' +
                '<div style="width:20px;height:20px;border-radius:50%;background:#FFF;position:absolute;top:2px;right:2px;box-shadow:0 2px 4px rgba(0,0,0,0.2);transition:right 0.3s"></div>' +
              '</div>' +
            '</div>' +

            '<div style="display:flex;justify-content:space-between;align-items:center;padding:16px 0">' +
              '<div>' +
                '<div style="font-size:14px;font-weight:500;color:#EEF2FF">Rapports par Email</div>' +
                '<div style="font-size:12px;color:#8B9EC7;margin-top:4px">Résumé hebdomadaire de votre activité</div>' +
              '</div>' +
              '<div onclick="ProfilePage.toggle(this)" data-active="false" style="width:40px;height:24px;border-radius:12px;background:rgba(255,255,255,0.1);position:relative;cursor:pointer;transition:background 0.3s">' +
                '<div style="width:20px;height:20px;border-radius:50%;background:#8B9EC7;position:absolute;top:2px;right:18px;box-shadow:0 2px 4px rgba(0,0,0,0.2);transition:right 0.3s"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="card">' +
            '<h3 style="font-size:16px;margin-bottom:20px;display:flex;align-items:center;gap:8px">🔐 Sécurité & Accès</h3>' +
            '<div id="profile-msg" style="display:none;padding:10px;border-radius:8px;background:rgba(0,229,160,0.1);color:#00E5A0;margin-bottom:16px;font-size:13px"></div>' +
            '<div style="display:grid;gap:16px">' +
              '<div>' +
                '<label style="display:block;font-size:12px;color:#8B9EC7;margin-bottom:6px">Nom complet</label>' +
                '<input type="text" id="profile-name" class="form-input" value="' + user.name + '" />' +
              '</div>' +
              '<div>' +
                '<label style="display:block;font-size:12px;color:#8B9EC7;margin-bottom:6px">Email</label>' +
                '<input type="email" id="profile-email" class="form-input" value="' + user.email + '" />' +
              '</div>' +
              '<div>' +
                '<label style="display:block;font-size:12px;color:#8B9EC7;margin-bottom:6px">Nouveau mot de passe (optionnel)</label>' +
                '<input type="password" id="profile-pwd" class="form-input" placeholder="Laissez vide pour conserver" />' +
              '</div>' +
              '<div style="margin-top:8px">' +
                Components.button('Mettre à jour', { variant: 'primary', onClick: 'ProfilePage.update()' }) +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
};

window.ProfilePage = {
  toggle: function(el) {
    var isActive = el.getAttribute('data-active') === 'true';
    var newActive = !isActive;
    el.setAttribute('data-active', newActive);
    var color = Auth.getRoleColor();
    el.style.background = newActive ? color : 'rgba(255,255,255,0.1)';
    var knob = el.children[0];
    knob.style.right = newActive ? '2px' : '18px';
    knob.style.background = newActive ? '#FFF' : '#8B9EC7';
  },

  update: function() {
    var name = document.getElementById('profile-name').value;
    var email = document.getElementById('profile-email').value;
    var pwd = document.getElementById('profile-pwd').value;
    var msg = document.getElementById('profile-msg');
    
    var data = { name: name, email: email };
    if (pwd) data.password = pwd;

    Api.put('/users/me', data).then(function() {
      msg.textContent = '✅ Profil mis à jour avec succès !';
      msg.style.display = 'block';
      
      // Fetch fresh user data from API to avoid caching computed properties
      Api.get('/auth/me').then(function(res) {
        if (res.user) {
          localStorage.setItem('user', JSON.stringify(res.user));
          setTimeout(function() { App.render(); }, 1000);
        }
      });
    }).catch(function(err) {
      alert("Erreur lors de la mise à jour");
    });
  }
};
