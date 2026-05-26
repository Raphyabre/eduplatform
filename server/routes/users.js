// ============================================================
// EduPlatform — Users Routes
// ============================================================
const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const { authMiddleware } = require('./auth');

// GET /api/users — List all users (admin only)
router.get('/', authMiddleware, (req, res) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Accès refusé' });
  }
  const db = req.db;
  const users = db.prepare(`
    SELECT u.id, u.name, u.email, u.role, u.avatar, u.joined,
      (SELECT COUNT(*) FROM enrollments WHERE user_id = u.id) as course_count
    FROM users u
    ORDER BY u.role, u.name
  `).all();

  res.json({ users });
});

// GET /api/users/:id/dashboard — Dashboard stats
router.get('/:id/dashboard', authMiddleware, (req, res) => {
  const db = req.db;
  const userId = req.params.id === 'me' ? req.userId : parseInt(req.params.id);

  const user = db.prepare('SELECT id, name, email, role, avatar, joined FROM users WHERE id = ?').get(userId);
  if (!user) return res.status(404).json({ error: 'Utilisateur non trouvé' });

  if (user.role === 'student') {
    // Enrolled courses with progress
    const enrolledCourses = db.prepare(`
      SELECT c.*, e.progress, u.name as instructor_name,
        (SELECT COUNT(*) FROM enrollments WHERE course_id = c.id) as enrolled
      FROM enrollments e
      JOIN courses c ON e.course_id = c.id
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE e.user_id = ?
    `).all(userId);

    const grades = db.prepare(`
      SELECT g.*, c.title as course_title, c.color as course_color
      FROM grades g
      JOIN courses c ON g.course_id = c.id
      WHERE g.user_id = ?
    `).all(userId);

    const quizResults = db.prepare('SELECT COUNT(*) as total, SUM(CASE WHEN note_on_20 >= 10 THEN 1 ELSE 0 END) as passed FROM quiz_results WHERE user_id = ?').get(userId);

    // Calculate average
    let avg = 0;
    let totalCoeff = 0;
    for (const g of grades) {
      avg += g.note * g.coeff;
      totalCoeff += g.coeff;
    }
    avg = totalCoeff > 0 ? avg / totalCoeff : 0;

    // Calculate overall progress
    let totalProgress = 0;
    for (const c of enrolledCourses) totalProgress += c.progress;
    const avgProgress = enrolledCourses.length > 0 ? Math.round(totalProgress / enrolledCourses.length) : 0;

    res.json({
      user,
      stats: {
        coursesEnrolled: enrolledCourses.length,
        avgProgress,
        average: parseFloat(avg.toFixed(1)),
        quizPassed: quizResults.passed || 0,
        quizTotal: quizResults.total || 0
      },
      courses: enrolledCourses.map(c => ({
        id: c.id, title: c.title, description: c.description, category: c.category,
        level: c.level, duration: c.duration, modules: c.modules, icon: c.icon,
        color: c.color, rating: c.rating, hasQuiz: c.has_quiz === 1,
        instructor: c.instructor_name, enrolled: c.enrolled, progress: c.progress
      })),
      grades: grades.map(g => ({
        course: g.course_title, courseColor: g.course_color,
        note: g.note, coeff: g.coeff, quizNote: g.quiz_note, courseId: g.course_id
      }))
    });

  } else if (user.role === 'instructor') {
    const myCourses = db.prepare(`
      SELECT c.*,
        (SELECT COUNT(*) FROM enrollments WHERE course_id = c.id) as enrolled
      FROM courses c WHERE c.instructor_id = ?
    `).all(userId);

    const studentCount = db.prepare(`
      SELECT COUNT(DISTINCT e.user_id) as count
      FROM enrollments e
      JOIN courses c ON e.course_id = c.id
      WHERE c.instructor_id = ?
    `).get(userId);

    res.json({
      user,
      stats: {
        coursesCreated: myCourses.length,
        totalStudents: studentCount.count,
        totalEnrollments: myCourses.reduce((s,c) => s + c.enrolled, 0)
      },
      courses: myCourses
    });

  } else if (user.role === 'admin') {
    const totalStudents = db.prepare("SELECT COUNT(*) as c FROM users WHERE role='student'").get().c;
    const totalInstructors = db.prepare("SELECT COUNT(*) as c FROM users WHERE role='instructor'").get().c;
    const totalCourses = db.prepare('SELECT COUNT(*) as c FROM courses').get().c;
    const totalQuiz = db.prepare('SELECT COUNT(*) as c FROM quiz_results').get().c;
    const avgQuiz = db.prepare('SELECT AVG(note_on_20) as avg FROM quiz_results').get().avg || 0;

    const courses = db.prepare(`
      SELECT c.*, u.name as instructor_name,
        (SELECT COUNT(*) FROM enrollments WHERE course_id = c.id) as enrolled
      FROM courses c
      LEFT JOIN users u ON c.instructor_id = u.id
    `).all();

    res.json({
      user,
      stats: {
        totalStudents,
        totalInstructors,
        totalCourses,
        totalQuiz,
        avgQuizScore: parseFloat(avgQuiz.toFixed(1))
      },
      courses
    });
  }
});

// PUT /api/users/:id — Update user profile
router.put('/:id', authMiddleware, (req, res) => {
  const db = req.db;
  const userId = req.params.id === 'me' ? req.userId : parseInt(req.params.id);

  if (req.userId !== userId && req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Accès refusé' });
  }

  const { name, email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
  if (!user) return res.status(404).json({ error: 'Utilisateur non trouvé' });

  if (password) {
    const hash = bcrypt.hashSync(password, 10);
    db.prepare('UPDATE users SET name=?, email=?, password=? WHERE id=?')
      .run(name || user.name, email || user.email, hash, userId);
  } else {
    db.prepare('UPDATE users SET name=?, email=? WHERE id=?')
      .run(name || user.name, email || user.email, userId);
  }

  res.json({ message: 'Profil mis à jour' });
});

module.exports = router;
