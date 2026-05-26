// ============================================================
// EduPlatform — Frontend API Module
// ============================================================
window.Api = {
  BASE: '/api',
  
  getToken: function() {
    return localStorage.getItem('eduplatform_token');
  },

  setToken: function(token) {
    localStorage.setItem('eduplatform_token', token);
  },

  clearToken: function() {
    localStorage.removeItem('eduplatform_token');
  },

  headers: function() {
    var h = { 'Content-Type': 'application/json' };
    var token = this.getToken();
    if (token) h['Authorization'] = 'Bearer ' + token;
    return h;
  },

  get: function(url) {
    return fetch(this.BASE + url, { headers: this.headers() })
      .then(function(r) { 
        if (!r.ok) throw r;
        return r.json(); 
      });
  },

  post: function(url, data) {
    return fetch(this.BASE + url, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify(data)
    }).then(function(r) {
      if (!r.ok) throw r;
      return r.json();
    });
  },

  put: function(url, data) {
    return fetch(this.BASE + url, {
      method: 'PUT',
      headers: this.headers(),
      body: JSON.stringify(data)
    }).then(function(r) {
      if (!r.ok) throw r;
      return r.json();
    });
  },

  del: function(url) {
    return fetch(this.BASE + url, {
      method: 'DELETE',
      headers: this.headers()
    }).then(function(r) {
      if (!r.ok) throw r;
      return r.json();
    });
  }
};
