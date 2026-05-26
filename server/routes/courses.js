// ============================================================
// EduPlatform — Courses Routes
// ============================================================
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('./auth');

// GET /api/courses — List all courses (public)
router.get('/', (req, res) => {
  const db = req.db;
  const courses = db.prepare(`
    SELECT c.*, u.name as instructor_name,
      (SELECT COUNT(*) FROM enrollments WHERE course_id = c.id) as enrolled
    FROM courses c
    LEFT JOIN users u ON c.instructor_id = u.id
    ORDER BY c.created_at DESC
  `).all();

  res.json({ courses: courses.map(formatCourse) });
});

// GET /api/courses/:id — Single course detail
router.get('/:id', (req, res) => {
  const db = req.db;
  const course = db.prepare(`
    SELECT c.*, u.name as instructor_name,
      (SELECT COUNT(*) FROM enrollments WHERE course_id = c.id) as enrolled
    FROM courses c
    LEFT JOIN users u ON c.instructor_id = u.id
    WHERE c.id = ?
  `).get(req.params.id);

  if (!course) return res.status(404).json({ error: 'Cours non trouvé' });
  res.json({ course: formatCourse(course) });
});

// POST /api/courses — Create a course (auth required)
router.post('/', authMiddleware, (req, res) => {
  if (req.userRole === 'student') {
    return res.status(403).json({ error: 'Accès refusé' });
  }

  const db = req.db;
  const { title, description, category, level, duration, modules, icon, color, has_quiz } = req.body;

  if (!title || !category) {
    return res.status(400).json({ error: 'Titre et catégorie requis' });
  }

  const result = db.prepare(`
    INSERT INTO courses (title, description, category, level, duration, modules, icon, color, has_quiz, instructor_id)
    VALUES (?,?,?,?,?,?,?,?,?,?)
  `).run(
    title,
    description !== undefined ? description : '',
    category,
    level || 'Débutant',
    duration || '10h',
    modules || 8,
    icon || '✨',
    color || '#00CFFF',
    has_quiz ? 1 : 0,
    req.userId
  );

  const course = db.prepare(`
    SELECT c.*, u.name as instructor_name,
      (SELECT COUNT(*) FROM enrollments WHERE course_id = c.id) as enrolled
    FROM courses c
    LEFT JOIN users u ON c.instructor_id = u.id
    WHERE c.id = ?
  `).get(result.lastInsertRowid);

  res.status(201).json({ course: formatCourse(course) });
});

// PUT /api/courses/:id — Update a course
router.put('/:id', authMiddleware, (req, res) => {
  const db = req.db;
  const { title, description, category, level, duration, modules, icon, color, has_quiz } = req.body;

  const existing = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Cours non trouvé' });

  if (existing.instructor_id !== req.userId && req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Accès refusé' });
  }

  db.prepare(`
    UPDATE courses SET title=?, description=?, category=?, level=?, duration=?, modules=?, icon=?, color=?, has_quiz=?
    WHERE id = ?
  `).run(
    title !== undefined ? title : existing.title,
    description !== undefined ? description : existing.description,
    category !== undefined ? category : existing.category,
    level !== undefined ? level : existing.level,
    duration !== undefined ? duration : existing.duration,
    modules !== undefined ? modules : existing.modules,
    icon !== undefined ? icon : existing.icon,
    color !== undefined ? color : existing.color,
    has_quiz !== undefined ? (has_quiz ? 1 : 0) : existing.has_quiz,
    req.params.id
  );

  res.json({ message: 'Cours mis à jour' });
});

// DELETE /api/courses/:id
router.delete('/:id', authMiddleware, (req, res) => {
  const db = req.db;
  const existing = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Cours non trouvé' });

  if (existing.instructor_id !== req.userId && req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Accès refusé' });
  }

  db.prepare('DELETE FROM schedule_events WHERE course_id = ?').run(req.params.id);
  db.prepare('DELETE FROM enrollments WHERE course_id = ?').run(req.params.id);
  db.prepare('DELETE FROM grades WHERE course_id = ?').run(req.params.id);
  db.prepare('DELETE FROM quiz_results WHERE course_id = ?').run(req.params.id);
  db.prepare('DELETE FROM courses WHERE id = ?').run(req.params.id);
  res.json({ message: 'Cours supprimé' });
});

// POST /api/courses/:id/enroll — Enroll current user
router.post('/:id/enroll', authMiddleware, (req, res) => {
  const db = req.db;
  try {
    db.prepare('INSERT INTO enrollments (user_id, course_id, progress) VALUES (?,?,0)').run(req.userId, req.params.id);
    res.status(201).json({ message: 'Inscrit avec succès' });
  } catch (e) {
    res.status(409).json({ error: 'Déjà inscrit à ce cours' });
  }
});

// PUT /api/courses/:id/progress — Update progress
router.put('/:id/progress', authMiddleware, (req, res) => {
  const db = req.db;
  const { progress } = req.body;
  db.prepare('UPDATE enrollments SET progress = ? WHERE user_id = ? AND course_id = ?')
    .run(progress, req.userId, req.params.id);
  res.json({ message: 'Progression mise à jour' });
});

function formatCourse(c) {
  return {
    id: c.id,
    title: c.title,
    description: c.description,
    category: c.category,
    level: c.level,
    duration: c.duration,
    modules: c.modules,
    icon: c.icon,
    color: c.color,
    rating: c.rating,
    hasQuiz: c.has_quiz === 1,
    instructor: c.instructor_name || 'Inconnu',
    enrolled: c.enrolled || 0
  };
}

module.exports = router;
