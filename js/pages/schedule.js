// ============================================================
// EduPlatform — Schedule Page V2 — Ultra-Professional
// ============================================================
window.Pages = window.Pages || {};

window.Pages.schedule = {
  render: function () {
    var events = window.AppData.scheduleEvents || [];
    var days = [
      { name: 'Lundi', date: 'Lundi', abbr: 'LUN' },
      { name: 'Mardi', date: 'Mardi', abbr: 'MAR' },
      { name: 'Mercredi', date: 'Mercredi', abbr: 'MER' },
      { name: 'Jeudi', date: 'Jeudi', abbr: 'JEU' },
      { name: 'Vendredi', date: 'Vendredi', abbr: 'VEN' }
    ];

    // Count total events
    var totalEvents = events.length;
    var totalHours = 0;
    events.forEach(function() { totalHours += 2; }); // ~2h per event

    var gridHtml = '';
    days.forEach(function (day, di) {
      var isToday = di === new Date().getDay() - 1; // 0 for Monday
      var dayEvents = events.filter(function (e) { return e.day === di; });

      var headerStyle = isToday
        ? 'background:rgba(0,207,255,0.08);border:1px solid rgba(0,207,255,0.15);border-radius:12px;padding:12px 8px;margin-bottom:14px'
        : 'padding:12px 8px;margin-bottom:14px';
      var dayColor = isToday ? '#00CFFF' : '#8B9EC7';
      var todayBadge = isToday ? '<div style="width:6px;height:6px;border-radius:50%;background:#00E5A0;margin:0 auto 4px;box-shadow:0 0 6px rgba(0,229,160,0.4)"></div>' : '';

      var eventsHtml = '';
      if (dayEvents.length === 0) {
        eventsHtml =
          '<div class="schedule-empty">' +
            '<div style="font-size:20px;margin-bottom:6px;opacity:0.5">📭</div>' +
            'Libre' +
          '</div>';
      } else {
        dayEvents.forEach(function (ev) {
          eventsHtml +=
            '<div class="schedule-event" style="background:' + ev.color + '0a;border-left-color:' + ev.color + '">' +
              '<div class="schedule-event-time" style="color:' + ev.color + '">' + ev.time + '</div>' +
              '<div class="schedule-event-title">' + ev.title + '</div>' +
              '<div class="schedule-event-room">📍 ' + ev.room + '</div>' +
            '</div>';
        });
      }

      gridHtml +=
        '<div class="fade-in-up stagger-' + (di + 1) + '">' +
          '<div style="text-align:center;' + headerStyle + '">' +
            todayBadge +
            '<div style="font-size:10px;font-family:\'Syne\',sans-serif;font-weight:700;color:' + dayColor + ';letter-spacing:1px;margin-bottom:2px">' + day.abbr + '</div>' +
            '<div style="font-size:14px;font-weight:700;color:#EEF2FF">' + day.name + '</div>' +
          '</div>' +
          '<div class="schedule-events">' + eventsHtml + '</div>' +
        '</div>';
    });

    return '<div class="page">' +
      '<div class="page-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">' +
        '<div>' +
          '<h2 style="margin:0;font-size:24px;font-family:\'Syne\',sans-serif;font-weight:800">Planning de la semaine</h2>' +
          '<p style="margin:4px 0 0;font-size:14px;color:#8B9EC7">Semaine actuelle</p>' +
        '</div>' +
        '<div style="display:flex;gap:12px">' +
          '<div class="card" style="padding:10px 16px;display:flex;align-items:center;gap:8px">' +
            '<span style="font-size:14px">📅</span>' +
            '<div>' +
              '<div style="font-size:16px;font-weight:800;color:#00CFFF;font-family:\'Syne\',sans-serif">' + totalEvents + '</div>' +
              '<div style="font-size:10px;color:#4A5A7A">séances</div>' +
            '</div>' +
          '</div>' +
          '<div class="card" style="padding:10px 16px;display:flex;align-items:center;gap:8px">' +
            '<span style="font-size:14px">⏱️</span>' +
            '<div>' +
              '<div style="font-size:16px;font-weight:800;color:#FFB020;font-family:\'Syne\',sans-serif">' + totalHours + 'h</div>' +
              '<div style="font-size:10px;color:#4A5A7A">total</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="schedule-grid">' + gridHtml + '</div>' +
    '</div>';
  }
};
