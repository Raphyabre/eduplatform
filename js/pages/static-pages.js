// ============================================================
// EduPlatform — Static Pages V2 — Ultra-Professional
// ============================================================
window.Pages = window.Pages || {};

function renderTopNav() {
  return '<nav class="top-nav">' +
    '<div class="top-nav-brand" onclick="App.navigate(\'home\')">' +
      '<div style="width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,rgba(0,207,255,0.15),rgba(168,85,247,0.1));display:flex;align-items:center;justify-content:center;font-size:18px">🎓</div>' +
      '<span>EduPlatform</span>' +
    '</div>' +
    '<div class="top-nav-links">' +
      '<button class="top-nav-link" onclick="App.navigate(\'home\')">Accueil</button>' +
      '<button class="top-nav-link" onclick="App.navigate(\'about\')">À propos</button>' +
      '<button class="top-nav-link" onclick="App.navigate(\'contact\')">Contact</button>' +
      '<button class="btn btn-primary btn-sm" onclick="App.navigate(\'login-page\')" style="margin-left:8px">Se connecter →</button>' +
    '</div>' +
  '</nav>';
}

// ========================== HOME PAGE ==========================
window.Pages.home = {
  render: function () {
    var courses = window.AppData.courses;

    // Featured courses
    var featuredHtml = '';
    courses.slice(0, 3).forEach(function (c, i) {
      featuredHtml +=
        '<div class="course-card fade-in-up stagger-' + (i+1) + '" onclick="App.navigate(\'login-page\')">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px">' +
            '<div style="width:56px;height:56px;border-radius:14px;background:' + c.color + '12;display:flex;align-items:center;justify-content:center;font-size:28px">' + c.icon + '</div>' +
            Components.badge(c.level, c.color) +
          '</div>' +
          Components.badge(c.category, c.color) +
          '<h4 style="margin:10px 0 8px;font-size:16px;color:#EEF2FF;line-height:1.4">' + c.title + '</h4>' +
          '<p style="font-size:13px;color:#8B9EC7;line-height:1.6;margin:0 0 16px;flex:1">' + c.description + '</p>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;padding-top:14px;border-top:1px solid rgba(0,200,255,0.06)">' +
            '<div style="display:flex;align-items:center;gap:8px">' +
              Components.avatar(c.instructor.split(' ').pop().charAt(0) + c.instructor.charAt(0), c.color, 'sm') +
              '<span style="font-size:12px;color:#8B9EC7">' + c.instructor + '</span>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:4px;font-size:12px;color:#FFB020">⭐ ' + c.rating + '</div>' +
          '</div>' +
        '</div>';
    });

    // All 6 courses mini-grid
    var allCoursesHtml = '';
    courses.forEach(function (c) {
      allCoursesHtml +=
        '<div class="card" style="padding:18px;cursor:pointer;transition:all 0.25s ease" onclick="App.navigate(\'login-page\')" onmouseover="this.style.borderColor=\'' + c.color + '30\';this.style.transform=\'translateY(-2px)\'" onmouseout="this.style.borderColor=\'\';this.style.transform=\'\'">' +
          '<div style="display:flex;align-items:center;gap:14px">' +
            '<div style="font-size:28px">' + c.icon + '</div>' +
            '<div style="flex:1">' +
              '<div style="font-size:13px;font-weight:600;color:#EEF2FF;margin-bottom:2px">' + c.title + '</div>' +
              '<div style="font-size:11px;color:#4A5A7A">' + c.instructor + ' · ' + c.duration + ' · ' + c.modules + ' modules</div>' +
            '</div>' +
            '<div style="font-size:11px;color:' + c.color + ';font-weight:700">' + c.enrolled + ' inscrits</div>' +
          '</div>' +
        '</div>';
    });

    // Features
    var featuresData = [
      { icon: '🎯', title: 'Parcours personnalisé', desc: 'Suivez votre progression en temps réel avec des parcours d\'apprentissage adaptés à votre rythme.', color: '#00CFFF' },
      { icon: '🏆', title: 'Quiz auto-corrigés', desc: 'Validez vos acquis avec des quiz interactifs. Notes calculées automatiquement sur 20.', color: '#FFB020' },
      { icon: '📊', title: 'Analytics avancés', desc: 'Tableaux de bord détaillés pour étudiants, formateurs et administrateurs.', color: '#00E5A0' },
      { icon: '🔒', title: 'Multi-rôles sécurisé', desc: 'Trois niveaux d\'accès — étudiant, formateur, administrateur — avec des interfaces dédiées.', color: '#A855F7' }
    ];
    var featuresHtml = '';
    featuresData.forEach(function (f, i) {
      featuresHtml +=
        '<div class="feature-card fade-in-up stagger-' + (i+1) + '">' +
          '<div style="width:56px;height:56px;border-radius:14px;background:' + f.color + '10;display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 16px">' + f.icon + '</div>' +
          '<div class="feature-title">' + f.title + '</div>' +
          '<div class="feature-desc">' + f.desc + '</div>' +
        '</div>';
    });

    // Stats marquee
    var statsData = [
      { value: '6', label: 'Formations', suffix: '+', color: '#00CFFF' },
      { value: '247', label: 'Étudiants actifs', suffix: '+', color: '#FFB020' },
      { value: '225', label: 'Heures de contenu', suffix: 'h', color: '#00E5A0' },
      { value: '4.8', label: 'Note moyenne', suffix: '/5', color: '#A855F7' },
      { value: '82', label: 'Taux de réussite', suffix: '%', color: '#FF5470' },
      { value: '6', label: 'Formateurs experts', suffix: '', color: '#FF6B6B' }
    ];

    return renderTopNav() +

    // ===== HERO =====
    '<div class="hero-section" style="min-height:90vh">' +
      '<div class="hero-bg">' +
        '<div style="position:absolute;top:5%;left:10%;width:500px;height:500px;background:radial-gradient(circle,rgba(0,207,255,0.07),transparent 65%);animation:float 8s ease-in-out infinite"></div>' +
        '<div style="position:absolute;bottom:5%;right:5%;width:450px;height:450px;background:radial-gradient(circle,rgba(168,85,247,0.06),transparent 65%);animation:float 10s ease-in-out infinite reverse"></div>' +
        '<div style="position:absolute;top:35%;left:50%;width:400px;height:400px;background:radial-gradient(circle,rgba(255,176,32,0.04),transparent 60%);transform:translateX(-50%);animation:pulse 6s ease-in-out infinite"></div>' +
        // Grid pattern
        '<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(0,207,255,0.03) 1px,transparent 1px);background-size:40px 40px;opacity:0.5"></div>' +
      '</div>' +
      '<div class="hero-content fade-in-up">' +
        '<div style="display:inline-flex;align-items:center;gap:10px;background:rgba(0,207,255,0.08);border:1px solid rgba(0,207,255,0.15);border-radius:50px;padding:8px 20px;margin-bottom:28px;backdrop-filter:blur(8px)">' +
          '<div style="width:8px;height:8px;border-radius:50%;background:#00E5A0;animation:pulse 2s ease-in-out infinite"></div>' +
          '<span style="font-family:\'Syne\',sans-serif;font-weight:600;font-size:12px;color:#00CFFF;letter-spacing:0.5px">Plateforme E-Learning — Ibn Tofaïl University</span>' +
        '</div>' +
        '<h1 class="hero-title" style="font-size:52px;max-width:680px;margin:0 auto 24px">La formation<br>de demain, <span style="background:linear-gradient(135deg,#00CFFF,#A855F7);-webkit-background-clip:text;-webkit-text-fill-color:transparent">aujourd\'hui</span></h1>' +
        '<p class="hero-desc" style="max-width:560px;margin:0 auto 40px">Accédez à des formations de pointe en IA, Big Data, Cybersécurité et plus encore. Progression en temps réel, quiz interactifs et suivi personnalisé.</p>' +
        '<div class="hero-cta">' +
          Components.button('Accéder à la plateforme →', { variant: 'primary', large: true, onClick: "App.navigate('login-page')" }) +
          Components.button('Explorer les cours', { variant: 'ghost', large: true, onClick: "document.getElementById('featured-courses').scrollIntoView({behavior:'smooth'})" }) +
        '</div>' +

        // Floating stats
        '<div class="hero-stats" style="margin-top:72px">' +
          '<div class="fade-in-up stagger-1"><div class="hero-stat-value" style="color:#00CFFF">6<span style="font-size:20px;opacity:0.7">+</span></div><div class="hero-stat-label">Formations</div></div>' +
          '<div class="fade-in-up stagger-2"><div class="hero-stat-value" style="color:#FFB020">247<span style="font-size:20px;opacity:0.7">+</span></div><div class="hero-stat-label">Étudiants</div></div>' +
          '<div class="fade-in-up stagger-3"><div class="hero-stat-value" style="color:#00E5A0">225<span style="font-size:20px;opacity:0.7">h</span></div><div class="hero-stat-label">De contenu</div></div>' +
          '<div class="fade-in-up stagger-4"><div class="hero-stat-value" style="color:#A855F7">4.8<span style="font-size:20px;opacity:0.7">/5</span></div><div class="hero-stat-label">Satisfaction</div></div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    // ===== FEATURED COURSES =====
    '<div class="featured-section" id="featured-courses" style="padding:100px 32px">' +
      '<div style="text-align:center;margin-bottom:48px">' +
        '<div style="display:inline-flex;align-items:center;gap:8px;background:rgba(255,176,32,0.08);border:1px solid rgba(255,176,32,0.15);border-radius:50px;padding:6px 16px;margin-bottom:16px">' +
          '<span style="font-size:12px">🔥</span>' +
          '<span style="font-size:11px;font-weight:700;color:#FFB020;font-family:\'Syne\',sans-serif;letter-spacing:0.5px">FORMATIONS POPULAIRES</span>' +
        '</div>' +
        '<h2 class="section-title" style="font-size:36px">Nos formations phares</h2>' +
        '<p class="section-subtitle">Conçues par des experts pour vous former aux technologies les plus demandées</p>' +
      '</div>' +
      '<div class="courses-grid" style="max-width:1100px;margin:0 auto">' + featuredHtml + '</div>' +

      // All courses compact list
      '<div style="max-width:1100px;margin:48px auto 0">' +
        '<h3 style="font-size:18px;margin-bottom:16px;color:#EEF2FF">Toutes nos formations</h3>' +
        '<div style="display:grid;gap:10px">' + allCoursesHtml + '</div>' +
      '</div>' +
    '</div>' +

    // ===== FEATURES =====
    '<div style="padding:100px 32px;background:linear-gradient(180deg,transparent,rgba(0,207,255,0.02),transparent)">' +
      '<div style="max-width:1100px;margin:0 auto">' +
        '<div style="text-align:center;margin-bottom:48px">' +
          '<div style="display:inline-flex;align-items:center;gap:8px;background:rgba(0,229,160,0.08);border:1px solid rgba(0,229,160,0.15);border-radius:50px;padding:6px 16px;margin-bottom:16px">' +
            '<span style="font-size:12px">✨</span>' +
            '<span style="font-size:11px;font-weight:700;color:#00E5A0;font-family:\'Syne\',sans-serif;letter-spacing:0.5px">FONCTIONNALITÉS</span>' +
          '</div>' +
          '<h2 class="section-title" style="font-size:36px">Pourquoi EduPlatform ?</h2>' +
          '<p class="section-subtitle">Une plateforme pensée pour un apprentissage efficace et moderne</p>' +
        '</div>' +
        '<div class="features-grid">' + featuresHtml + '</div>' +
      '</div>' +
    '</div>' +

    // ===== STATS BANNER =====
    '<div style="padding:60px 32px;background:var(--bg-1);border-top:1px solid var(--border);border-bottom:1px solid var(--border)">' +
      '<div style="max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(6,1fr);gap:20px;text-align:center">' +
        statsData.map(function(s) {
          return '<div>' +
            '<div style="font-family:\'Syne\',sans-serif;font-weight:800;font-size:28px;color:' + s.color + '">' + s.value + '<span style="font-size:16px;opacity:0.7">' + s.suffix + '</span></div>' +
            '<div style="font-size:12px;color:#8B9EC7;margin-top:4px">' + s.label + '</div>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>' +

    // ===== CTA SECTION =====
    '<div style="padding:100px 32px;text-align:center;position:relative;overflow:hidden">' +
      '<div style="position:absolute;top:50%;left:50%;width:600px;height:600px;background:radial-gradient(circle,rgba(0,207,255,0.06),transparent 60%);transform:translate(-50%,-50%);pointer-events:none"></div>' +
      '<div style="position:relative;z-index:1;max-width:600px;margin:0 auto">' +
        '<h2 style="font-size:36px;margin-bottom:16px;font-family:\'Syne\',sans-serif;font-weight:800;background:linear-gradient(135deg,#EEF2FF,#00CFFF);-webkit-background-clip:text;-webkit-text-fill-color:transparent">Prêt à commencer ?</h2>' +
        '<p style="color:#8B9EC7;font-size:16px;margin-bottom:32px;line-height:1.7">Rejoignez plus de 247 étudiants qui développent leurs compétences avec EduPlatform.</p>' +
        Components.button('Créer un compte gratuitement →', { variant: 'primary', large: true, onClick: "App.navigate('login-page')" }) +
      '</div>' +
    '</div>' +

    // ===== FOOTER =====
    '<footer class="site-footer" style="padding:40px 32px">' +
      '<div style="max-width:1100px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px">' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<span style="font-size:18px">🎓</span>' +
          '<span style="font-family:\'Syne\',sans-serif;font-weight:700;font-size:14px;color:#EEF2FF">EduPlatform</span>' +
        '</div>' +
        '<div style="font-size:13px;color:#4A5A7A">© 2025-2026 · Université Ibn Tofaïl · Faculté des Sciences · Kénitra</div>' +
        '<div style="display:flex;gap:16px">' +
          '<button class="top-nav-link" style="font-size:12px" onclick="App.navigate(\'about\')">À propos</button>' +
          '<button class="top-nav-link" style="font-size:12px" onclick="App.navigate(\'contact\')">Contact</button>' +
        '</div>' +
      '</div>' +
    '</footer>';
  }
};

// ========================== ABOUT PAGE ==========================
window.Pages.about = {
  render: function () {
    var team = [
      { name: 'Dr. Saïd Tkatek', initials: 'ST', color: '#00CFFF', role: 'Responsable du Master', specialty: 'IA & Machine Learning, Développement Web' },
      { name: 'Dr. Benali', initials: 'DB', color: '#FFB020', role: 'Enseignant-chercheur', specialty: 'Big Data & Architecture Distribuée' },
      { name: 'Dr. Mansouri', initials: 'DM', color: '#FF5470', role: 'Enseignant-chercheur', specialty: 'Cybersécurité & Ethical Hacking' },
      { name: 'Dr. Rachidi', initials: 'DR', color: '#A855F7', role: 'Enseignant-chercheur', specialty: 'Cloud Computing & DevOps' },
      { name: 'Dr. Amrani', initials: 'DA', color: '#00E5A0', role: 'Enseignant-chercheur', specialty: 'Blockchain & Web3' },
      { name: 'Prof. Adjoint', initials: 'PA', color: '#FF6B6B', role: 'Chargé de TD', specialty: 'Travaux pratiques & Projets' }
    ];
    var teamHtml = '';
    team.forEach(function (t, i) {
      teamHtml +=
        '<div class="team-card fade-in-up stagger-' + (i+1) + '">' +
          '<div style="display:flex;justify-content:center;margin-bottom:16px">' +
            Components.avatar(t.initials, t.color, 'lg') +
          '</div>' +
          '<h4 style="font-size:15px;margin:0 0 4px;color:#EEF2FF">' + t.name + '</h4>' +
          '<div style="font-size:11px;color:' + t.color + ';font-weight:700;font-family:\'Syne\',sans-serif;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px">' + t.role + '</div>' +
          '<p style="font-size:12px;color:#8B9EC7;margin:0;line-height:1.5">' + t.specialty + '</p>' +
        '</div>';
    });

    var milestones = [
      { year: '2024', title: 'Lancement du Master IABDCyS', desc: 'Création du programme spécialisé en IA, Big Data et Cybersécurité.' },
      { year: '2025', title: 'Déploiement d\'EduPlatform', desc: 'Mise en ligne de la plateforme e-learning avec quiz et suivi de progression.' },
      { year: '2026', title: '247+ étudiants formés', desc: 'Croissance rapide avec un taux de satisfaction de 4.8/5.' }
    ];
    var timelineHtml = '';
    milestones.forEach(function (m, i) {
      var col = ['#00CFFF', '#FFB020', '#00E5A0'][i];
      timelineHtml +=
        '<div style="display:flex;gap:20px;align-items:flex-start;margin-bottom:24px" class="fade-in-up stagger-' + (i+1) + '">' +
          '<div style="width:56px;height:56px;border-radius:14px;background:' + col + '10;border:1px solid ' + col + '20;display:flex;align-items:center;justify-content:center;font-family:\'Syne\',sans-serif;font-weight:800;font-size:14px;color:' + col + ';flex-shrink:0">' + m.year + '</div>' +
          '<div>' +
            '<h4 style="font-size:15px;color:#EEF2FF;margin:0 0 4px">' + m.title + '</h4>' +
            '<p style="font-size:13px;color:#8B9EC7;margin:0;line-height:1.6">' + m.desc + '</p>' +
          '</div>' +
        '</div>';
    });

    return renderTopNav() +
    '<div class="about-page fade-in">' +
      '<h1 style="font-size:40px">À propos</h1>' +
      '<div class="about-section">' +
        '<h2>🎯 Notre mission</h2>' +
        '<p>EduPlatform a pour mission de démocratiser l\'accès à un enseignement supérieur de qualité en proposant une plateforme d\'apprentissage en ligne moderne, interactive et accessible. Conçue pour les étudiants du Master <strong style="color:#00CFFF">Intelligence Artificielle, Big Data et Cybersécurité (IABDCyS)</strong> de l\'Université Ibn Tofaïl, notre plateforme offre des cours structurés, des quiz auto-corrigés et un suivi personnalisé de la progression.</p>' +
      '</div>' +
      '<div class="about-section">' +
        '<h2>🏛️ L\'université</h2>' +
        '<p>L\'Université Ibn Tofaïl, fondée en 1985 à Kénitra, est un établissement public d\'enseignement supérieur au Maroc. La Faculté des Sciences est reconnue pour son excellence en recherche et en formation dans les domaines des sciences et technologies.</p>' +
        '<div class="card" style="margin-top:16px;display:flex;gap:16px;flex-wrap:wrap">' +
          '<div style="flex:1;min-width:120px;text-align:center;padding:16px">' +
            '<div style="font-size:24px;font-weight:800;color:#00CFFF;font-family:\'Syne\',sans-serif">1985</div>' +
            '<div style="font-size:11px;color:#8B9EC7;margin-top:4px">Année de fondation</div>' +
          '</div>' +
          '<div style="flex:1;min-width:120px;text-align:center;padding:16px">' +
            '<div style="font-size:24px;font-weight:800;color:#FFB020;font-family:\'Syne\',sans-serif">14+</div>' +
            '<div style="font-size:11px;color:#8B9EC7;margin-top:4px">Départements</div>' +
          '</div>' +
          '<div style="flex:1;min-width:120px;text-align:center;padding:16px">' +
            '<div style="font-size:24px;font-weight:800;color:#00E5A0;font-family:\'Syne\',sans-serif">Kénitra</div>' +
            '<div style="font-size:11px;color:#8B9EC7;margin-top:4px">Localisation</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="about-section">' +
        '<h2>📅 Notre parcours</h2>' +
        timelineHtml +
      '</div>' +
      '<div class="about-section">' +
        '<h2>👨‍🏫 L\'équipe pédagogique</h2>' +
        '<div class="team-grid" style="margin-top:16px;grid-template-columns:repeat(3,1fr)">' + teamHtml + '</div>' +
      '</div>' +
      '<div style="margin-top:48px;text-align:center">' +
        Components.button('← Retour à l\'accueil', { variant: 'ghost', onClick: "App.navigate('home')" }) +
      '</div>' +
    '</div>';
  }
};

// ========================== CONTACT PAGE ==========================
window.Pages.contact = {
  render: function () {
    return renderTopNav() +
    '<div class="contact-page fade-in">' +
      '<h1>Contactez-nous</h1>' +
      '<p style="color:#8B9EC7;font-size:15px;margin-bottom:32px;line-height:1.7">Une question sur nos formations ? Un problème technique ? Notre équipe vous répond sous 48h.</p>' +
      '<div id="contact-success" class="success-msg" style="display:none;margin-bottom:20px">✅ Message envoyé avec succès ! Nous vous répondrons rapidement.</div>' +
      '<div class="card" style="border-radius:20px;padding:32px">' +
        '<div class="two-col-equal">' +
          '<div class="form-group">' +
            '<label class="form-label">Nom complet</label>' +
            '<input type="text" id="contact-name" class="form-input" placeholder="Votre nom complet" />' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">Email</label>' +
            '<input type="email" id="contact-email" class="form-input" placeholder="votre.email@example.com" />' +
          '</div>' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">Sujet</label>' +
          '<select id="contact-subject" class="form-select">' +
            '<option>Question générale</option>' +
            '<option>Problème technique</option>' +
            '<option>Inscription au Master</option>' +
            '<option>Partenariat</option>' +
            '<option>Autre</option>' +
          '</select>' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">Message</label>' +
          '<textarea id="contact-message" class="form-textarea" rows="5" placeholder="Décrivez votre demande en détail..."></textarea>' +
        '</div>' +
        Components.button('Envoyer le message →', { variant: 'primary', onClick: 'ContactPage.submit()' }) +
      '</div>' +
      '<div class="contact-info" style="margin-top:36px">' +
        '<div class="card" style="display:grid;grid-template-columns:repeat(3,1fr);gap:0;padding:0;overflow:hidden">' +
          '<div style="padding:24px;text-align:center;border-right:1px solid var(--border)">' +
            '<div style="font-size:24px;margin-bottom:8px">📍</div>' +
            '<div style="font-size:12px;font-weight:600;color:#EEF2FF;margin-bottom:4px">Adresse</div>' +
            '<div style="font-size:12px;color:#8B9EC7;line-height:1.5">Faculté des Sciences<br>Kénitra, Maroc</div>' +
          '</div>' +
          '<div style="padding:24px;text-align:center;border-right:1px solid var(--border)">' +
            '<div style="font-size:24px;margin-bottom:8px">📧</div>' +
            '<div style="font-size:12px;font-weight:600;color:#EEF2FF;margin-bottom:4px">Email</div>' +
            '<div style="font-size:12px;color:#8B9EC7">contact@eduplatform<br>.ibntofail.ac.ma</div>' +
          '</div>' +
          '<div style="padding:24px;text-align:center">' +
            '<div style="font-size:24px;margin-bottom:8px">📞</div>' +
            '<div style="font-size:12px;font-weight:600;color:#EEF2FF;margin-bottom:4px">Téléphone</div>' +
            '<div style="font-size:12px;color:#8B9EC7">+212 5 37 32 94 00</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="margin-top:36px;text-align:center">' +
        Components.button('← Retour à l\'accueil', { variant: 'ghost', onClick: "App.navigate('home')" }) +
      '</div>' +
    '</div>';
  }
};

window.ContactPage = {
  submit: function () {
    var success = document.getElementById('contact-success');
    if (success) success.style.display = 'flex';
    ['contact-name', 'contact-email', 'contact-message'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = '';
    });
    setTimeout(function () {
      if (success) success.style.display = 'none';
    }, 4000);
  }
};
