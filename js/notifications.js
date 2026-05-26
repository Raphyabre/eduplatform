// ============================================================
// EduPlatform — Simulated Real-time Notifications
// ============================================================

window.Notifications = {
  messages: [
    { icon: "🎓", text: "Nouvel étudiant inscrit en Cybersécurité", color: "#FF5470" },
    { icon: "📝", text: "Dr. Tkatek a publié un nouveau Quiz", color: "#00CFFF" },
    { icon: "⭐", text: "Fatima a obtenu 18.5/20 en Machine Learning", color: "#00E5A0" },
    { icon: "🚀", text: "Le cours Big Data a été mis à jour", color: "#FFB020" },
    { icon: "💬", text: "Nouveau commentaire dans le forum Cloud", color: "#A855F7" }
  ],

  init: function() {
    var container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:12px;pointer-events:none;';
    document.body.appendChild(container);

    // Démarrer la boucle de simulation (délai aléatoire entre 10s et 25s)
    this.scheduleNext();
  },

  scheduleNext: function() {
    var self = this;
    var delay = Math.floor(Math.random() * 15000) + 10000;
    setTimeout(function() {
      self.showRandomToast();
      self.scheduleNext();
    }, delay);
  },

  showToast: function(msg) {
    if (!window.Auth || !window.Auth.isLoggedIn() || window.App.currentView === 'login-page') return;

    var toast = document.createElement('div');
    toast.style.cssText = 'background:rgba(15,23,41,0.85);backdrop-filter:blur(10px);border:1px solid ' + msg.color + '40;border-left:4px solid ' + msg.color + ';border-radius:12px;padding:16px;color:#EEF2FF;font-size:13px;display:flex;align-items:center;gap:12px;box-shadow:0 10px 30px rgba(0,0,0,0.4);transform:translateX(120%);transition:all 0.5s cubic-bezier(0.4, 0, 0.2, 1);';
    toast.innerHTML = '<span style="font-size:20px;line-height:1">' + msg.icon + '</span><span>' + msg.text + '</span>';

    var container = document.getElementById('toast-container');
    if (container) {
      container.appendChild(toast);
      setTimeout(function() { toast.style.transform = 'translateX(0)'; }, 50);
      setTimeout(function() {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(function() { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 500);
      }, 4000);
    }
  },

  showRandomToast: function() {
    var msg = this.messages[Math.floor(Math.random() * this.messages.length)];
    this.showToast(msg);
  }
};

document.addEventListener('DOMContentLoaded', function() {
  setTimeout(function() {
    window.Notifications.init();
  }, 3000);
});
