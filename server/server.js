// ============================================================
// EduPlatform — Express Server
// ============================================================
const express = require('express');
const cors = require('cors');
const path = require('path');
const { getDb } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize database
const db = getDb();

// Middleware
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Inject db into all requests
app.use((req, res, next) => {
  req.db = db;
  next();
});

// Serve static frontend files from parent directory
app.use(express.static(path.join(__dirname, '..')));

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/grades', require('./routes/grades'));
app.use('/api/users', require('./routes/users'));
app.use('/api/schedule', require('./routes/schedule'));

// Fallback to index.html for SPA (excluding /api routes)
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Error]', err);
  res.status(500).json({ error: 'Erreur interne du serveur' });
});

app.listen(PORT, () => {
  console.log('');
  console.log('  ╔══════════════════════════════════════════╗');
  console.log('  ║                                          ║');
  console.log('  ║   🎓  EduPlatform Server                 ║');
  console.log('  ║                                          ║');
  console.log(`  ║   → http://localhost:${PORT}               ║`);
  console.log('  ║   → Base de données : SQLite             ║');
  console.log('  ║                                          ║');
  console.log('  ╚══════════════════════════════════════════╝');
  console.log('');
});
