// ============================================================
// EduPlatform — Utility Helpers
// ============================================================
window.Utils = {

  /**
   * Create a DOM element with attributes, styles, and children.
   * @param {string} tag - HTML tag name
   * @param {Object} attrs - attributes / styles object ({ style:{...}, className, id, ... })
   * @param {...(string|Node)} children - child nodes or HTML strings
   * @returns {HTMLElement}
   */
  el: function (tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (key === 'style' && typeof attrs[key] === 'object') {
          Object.keys(attrs[key]).forEach(function (prop) {
            node.style[prop] = attrs[key][prop];
          });
        } else if (key === 'className') {
          node.className = attrs[key];
        } else if (key === 'dataset') {
          Object.keys(attrs[key]).forEach(function (d) {
            node.dataset[d] = attrs[key][d];
          });
        } else if (key.startsWith('on') && typeof attrs[key] === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), attrs[key]);
        } else {
          node.setAttribute(key, attrs[key]);
        }
      });
    }
    var children = Array.prototype.slice.call(arguments, 2);
    children.forEach(function (child) {
      if (child === null || child === undefined) return;
      if (typeof child === 'string') {
        node.innerHTML += child;
      } else if (child instanceof Node) {
        node.appendChild(child);
      }
    });
    return node;
  },

  /**
   * querySelector shortcut
   */
  $: function (selector) {
    return document.querySelector(selector);
  },

  /**
   * querySelectorAll shortcut
   */
  $$: function (selector) {
    return document.querySelectorAll(selector);
  },

  /**
   * Convert an HTML string to DOM nodes.
   * @param {string} htmlString
   * @returns {DocumentFragment}
   */
  html: function (htmlString) {
    var tpl = document.createElement('template');
    tpl.innerHTML = htmlString.trim();
    return tpl.content;
  },

  /**
   * Basic XSS sanitisation — escapes HTML entities.
   * @param {string} str
   * @returns {string}
   */
  sanitize: function (str) {
    if (typeof str !== 'string') return '';
    var map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return str.replace(/[&<>"']/g, function (c) { return map[c]; });
  },

  /**
   * Return a coloured <span> based on note value.
   * >=16 green, >=14 amber, else red.
   */
  formatNote: function (note) {
    if (note === null || note === undefined) return '<span style="color:#4A5A7A">—</span>';
    var color = note >= 16 ? '#00E5A0' : (note >= 14 ? '#FFB020' : '#FF5470');
    return '<span style="color:' + color + ';font-weight:600">' + note.toFixed(1) + '</span>';
  },

  /**
   * Weighted average calculation.
   * @param {Array} grades - [{ note, coeff }]
   * @returns {number}
   */
  calculateAverage: function (grades) {
    var totalWeighted = 0;
    var totalCoeff = 0;
    grades.forEach(function (g) {
      totalWeighted += g.note * g.coeff;
      totalCoeff += g.coeff;
    });
    return totalCoeff === 0 ? 0 : totalWeighted / totalCoeff;
  },

  /**
   * Convert hex colour to rgba string.
   * @param {string} hex - e.g. "#00CFFF"
   * @param {number} alpha - 0-1
   * @returns {string}
   */
  hexToRgba: function (hex, alpha) {
    hex = hex.replace('#', '');
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    var r = parseInt(hex.substring(0, 2), 16);
    var g = parseInt(hex.substring(2, 4), 16);
    var b = parseInt(hex.substring(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }
};
