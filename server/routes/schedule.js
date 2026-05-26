// ============================================================
// EduPlatform — Schedule Routes
// ============================================================
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('./auth');

// GET /api/schedule — Get schedule events
router.get('/', authMiddleware, (req, res) => {
  const db = req.db;

  // For students: only events for enrolled courses
  // For instructors: events for their courses
  // For admin: all events
  let events;

  if (req.userRole === 'admin') {
    events = db.prepare('SELECT * FROM schedule_events ORDER BY day, time').all();
  } else if (req.userRole === 'instructor') {
    events = db.prepare(`
      SELECT se.* FROM schedule_events se
      JOIN courses c ON se.course_id = c.id
      WHERE c.instructor_id = ?
      ORDER BY se.day, se.time
    `).all(req.userId);
  } else {
    events = db.prepare(`
      SELECT se.* FROM schedule_events se
      JOIN enrollments e ON se.course_id = e.course_id
      WHERE e.user_id = ?
      ORDER BY se.day, se.time
    `).all(req.userId);
  }

  res.json({
    events: events.map(e => ({
      id: e.id,
      day: e.day,
      time: e.time,
      title: e.title,
      room: e.room,
      color: e.color,
      courseId: e.course_id
    }))
  });
});

module.exports = router;
