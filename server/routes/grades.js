// ============================================================
// EduPlatform — Grades Routes
// ============================================================
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('./auth');

// GET /api/grades — Get grades for current user
router.get('/', authMiddleware, (req, res) => {
  const db = req.db;
  const grades = db.prepare(`
    SELECT g.*, c.title as course_title, c.color as course_color
    FROM grades g
    JOIN courses c ON g.course_id = c.id
    WHERE g.user_id = ?
    ORDER BY g.created_at DESC
  `).all(req.userId);

  res.json({
    grades: grades.map(g => ({
      id: g.id,
      course: g.course_title,
      courseColor: g.course_color,
      note: g.note,
      coeff: g.coeff,
      quizNote: g.quiz_note,
      courseId: g.course_id
    }))
  });
});

// GET /api/grades/all — Get all grades (admin/instructor)
router.get('/all', authMiddleware, (req, res) => {
  if (req.userRole !== 'admin' && req.userRole !== 'instructor') {
    return res.status(403).json({ error: 'Accès refusé' });
  }
  const db = req.db;
  const grades = db.prepare(`
    SELECT g.*, c.title as course_title, u.name as student_name, u.avatar
    FROM grades g
    JOIN courses c ON g.course_id = c.id
    JOIN users u ON g.user_id = u.id
    ORDER BY g.created_at DESC
  `).all();

  res.json({ grades });
});

// POST /api/grades — Save a quiz result
router.post('/', authMiddleware, (req, res) => {
  const db = req.db;
  const { course_id, score, total } = req.body;

  if (!course_id || score === undefined || !total) {
    return res.status(400).json({ error: 'course_id, score et total requis' });
  }

  const noteOn20 = parseFloat(((score / total) * 20).toFixed(1));

  // Save quiz result
  db.prepare('INSERT INTO quiz_results (user_id, course_id, score, total, note_on_20) VALUES (?,?,?,?,?)')
    .run(req.userId, course_id, score, total, noteOn20);

  // Update or insert grade
  const existingGrade = db.prepare('SELECT * FROM grades WHERE user_id = ? AND course_id = ?')
    .get(req.userId, course_id);

  if (existingGrade) {
    db.prepare('UPDATE grades SET quiz_note = ? WHERE id = ?')
      .run(noteOn20, existingGrade.id);
  } else {
    db.prepare('INSERT INTO grades (user_id, course_id, note, coeff, quiz_note) VALUES (?,?,?,?,?)')
      .run(req.userId, course_id, noteOn20, 1, noteOn20);
  }

  res.status(201).json({ noteOn20, score, total, message: 'Résultat sauvegardé' });
});

// GET /api/grades/quiz-history — Quiz history for current user
router.get('/quiz-history', authMiddleware, (req, res) => {
  const db = req.db;
  const results = db.prepare(`
    SELECT qr.*, c.title as course_title, c.icon as course_icon
    FROM quiz_results qr
    JOIN courses c ON qr.course_id = c.id
    WHERE qr.user_id = ?
    ORDER BY qr.completed_at DESC
  `).all(req.userId);

  res.json({ results });
});

module.exports = router;
