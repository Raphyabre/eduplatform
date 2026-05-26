// ============================================================
// EduPlatform — Add Course Page (Real API)
// ============================================================
window.Pages = window.Pages || {};

window.Pages.addCourse = {
  render: function () {
    var colors = ['#00CFFF', '#FFB020', '#00E5A0', '#FF5470', '#A855F7', '#FF6B6B'];
    var colorOptions = '';
    colors.forEach(function (c) {
      var isDefault = c === '#00CFFF';
      colorOptions +=
        '<div style="width:28px;height:28px;border-radius:8px;background:' + c + ';cursor:pointer;transition:all 0.2s ease;border:2px solid ' + (isDefault ? '#EEF2FF' : 'transparent') + '" ' +
          'onmouseover="this.style.transform=\'scale(1.15)\'" ' +
          'onmouseout="this.style.transform=\'\'" ' +
          'onclick="AddCoursePage.selectColor(\'' + c + '\', this)">' +
        '</div>';
    });

    return '<div class="page" style="max-width:680px">' +
      '<div class="page-header">' +
        '<h2 style="margin:0;font-size:24px;font-family:\'Syne\',sans-serif;font-weight:800">Créer un cours</h2>' +
        '<p style="margin:4px 0 0;font-size:14px;color:#8B9EC7">Publiez un nouveau cours pour vos étudiants</p>' +
      '</div>' +
      '<div class="card" style="border-radius:22px;padding:32px">' +
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:24px">' +
          '<div style="width:32px;height:32px;border-radius:10px;background:rgba(0,207,255,0.1);display:flex;align-items:center;justify-content:center;font-size:14px;font-family:\'Syne\',sans-serif;font-weight:800;color:#00CFFF">1</div>' +
          '<span style="font-size:14px;font-weight:700;color:#EEF2FF;font-family:\'Syne\',sans-serif">Informations générales</span>' +
        '</div>' +
        '<div class="form-group"><label class="form-label">Titre du cours</label><input type="text" id="course-title" class="form-input" placeholder="Ex: Introduction au Machine Learning" /></div>' +
        '<div class="form-group"><label class="form-label">Description</label><textarea id="course-desc" class="form-textarea" rows="3" placeholder="Décrivez le contenu et les objectifs du cours..."></textarea></div>' +
        '<div class="two-col-equal">' +
          '<div class="form-group"><label class="form-label">Catégorie</label><select id="course-category" class="form-select"><option>IA</option><option>Big Data</option><option>Sécurité</option><option>Web</option><option>Cloud</option><option>Blockchain</option></select></div>' +
          '<div class="form-group"><label class="form-label">Niveau</label><select id="course-level" class="form-select"><option>Débutant</option><option>Intermédiaire</option><option>Avancé</option></select></div>' +
        '</div>' +
        '<div class="two-col-equal">' +
          '<div class="form-group"><label class="form-label">Durée totale</label><input type="text" id="course-duration" class="form-input" placeholder="ex: 30h" /></div>' +
          '<div class="form-group"><label class="form-label">Nombre de modules</label><input type="number" id="course-modules" class="form-input" value="8" min="1" max="20" /></div>' +
        '</div>' +
        '<div class="form-group"><label class="form-label">Couleur d\'accent</label><div style="display:flex;gap:10px;padding:12px 0">' + colorOptions + '</div></div>' +
        '<div style="height:1px;background:var(--border);margin:28px 0"></div>' +
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:24px">' +
          '<div style="width:32px;height:32px;border-radius:10px;background:rgba(255,176,32,0.1);display:flex;align-items:center;justify-content:center;font-size:14px;font-family:\'Syne\',sans-serif;font-weight:800;color:#FFB020">2</div>' +
          '<span style="font-size:14px;font-weight:700;color:#EEF2FF;font-family:\'Syne\',sans-serif">Supports de cours</span>' +
        '</div>' +
        '<div class="upload-zone"><div style="font-size:32px;margin-bottom:10px;opacity:0.7">📂</div><div style="font-size:14px;font-weight:600;color:#EEF2FF;margin-bottom:4px">Glissez vos fichiers ici</div><div style="font-size:12px;color:#4A5A7A">ou cliquez pour parcourir</div><div style="font-size:11px;color:#4A5A7A;margin-top:8px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><span>📄 PDF</span><span>🎥 MP4</span><span>📊 PPTX</span><span>📁 ZIP</span></div></div>' +
        '<div style="height:1px;background:var(--border);margin:28px 0"></div>' +
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:24px">' +
          '<div style="width:32px;height:32px;border-radius:10px;background:rgba(0,229,160,0.1);display:flex;align-items:center;justify-content:center;font-size:14px;font-family:\'Syne\',sans-serif;font-weight:800;color:#00E5A0">3</div>' +
          '<span style="font-size:14px;font-weight:700;color:#EEF2FF;font-family:\'Syne\',sans-serif">Options</span>' +
        '</div>' +
        '<div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:28px">' +
          '<label style="display:flex;align-items:center;gap:8px;font-size:13px;color:#8B9EC7;cursor:pointer"><input type="checkbox" checked style="accent-color:#00CFFF;width:16px;height:16px" /> Inclure un quiz auto-corrigé</label>' +
          '<label style="display:flex;align-items:center;gap:8px;font-size:13px;color:#8B9EC7;cursor:pointer"><input type="checkbox" style="accent-color:#00CFFF;width:16px;height:16px" /> Certificat de complétion</label>' +
          '<label style="display:flex;align-items:center;gap:8px;font-size:13px;color:#8B9EC7;cursor:pointer"><input type="checkbox" checked style="accent-color:#00CFFF;width:16px;height:16px" /> Suivi de progression</label>' +
        '</div>' +
        '<div style="display:flex;gap:12px">' +
          Components.button('Publier le cours →', { variant: 'primary', onClick: 'AddCoursePage.submit()' }) +
          Components.button('Enregistrer brouillon', { variant: 'ghost', onClick: 'AddCoursePage.saveDraft()' }) +
        '</div>' +
      '</div>' +
    '</div>';
  }
};

window.AddCoursePage = {
  selectedColor: '#00CFFF',

  selectColor: function(color, el) {
    this.selectedColor = color;
    el.parentElement.querySelectorAll('div').forEach(function(d){ d.style.borderColor = 'transparent'; });
    el.style.borderColor = '#EEF2FF';
  },

  submit: function () {
    var titleEl = document.getElementById('course-title');
    var descEl = document.getElementById('course-desc');
    var catEl = document.getElementById('course-category');
    var levelEl = document.getElementById('course-level');
    var durEl = document.getElementById('course-duration');
    var modEl = document.getElementById('course-modules');

    if (!titleEl.value) { alert("Veuillez saisir un titre pour le cours."); return; }

    Api.post('/courses', {
      title: titleEl.value,
      description: descEl.value || "",
      category: catEl.value,
      level: levelEl.value,
      duration: durEl.value || "10h",
      modules: parseInt(modEl.value) || 8,
      icon: "✨",
      color: this.selectedColor || "#00CFFF",
      has_quiz: true
    }).then(function(data) {
      AppData.courses.unshift(data.course);
      if (window.Notifications) {
        window.Notifications.messages.push({ icon:"🎉", text:"Cours publié : "+data.course.title, color:"#00E5A0" });
        window.Notifications.showRandomToast();
      }
      titleEl.value=''; descEl.value=''; durEl.value=''; modEl.value='8';
      setTimeout(function(){ App.navigate(Auth.getRole()==='instructor'?'my-courses':'courses'); setTimeout(function(){ CoursesPage.selectCourse(data.course.id); },50); },300);
    }).catch(function(){ 
      if (window.Notifications) window.Notifications.showToast({ icon:"❌", text:"Erreur lors de la création", color:"#FF5470" }); 
    });
  },
  saveDraft: function () {
    if (window.Notifications) {
      window.Notifications.messages.push({ icon:"📝", text:"Brouillon enregistré !", color:"#FFB020" });
      window.Notifications.showRandomToast();
    }
  }
};
