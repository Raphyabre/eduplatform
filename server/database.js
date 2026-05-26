// ============================================================
// EduPlatform — SQLite Database Setup + Seeding
// ============================================================
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'eduplatform.db');

let db;

function getDb() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initTables();
    seedIfEmpty();
  }
  return db;
}

function initTables() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('student','instructor','admin')),
      avatar TEXT,
      joined TEXT DEFAULT (date('now')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      category TEXT NOT NULL,
      level TEXT NOT NULL DEFAULT 'Débutant',
      duration TEXT,
      modules INTEGER DEFAULT 8,
      icon TEXT DEFAULT '📚',
      color TEXT DEFAULT '#00CFFF',
      rating REAL DEFAULT 5.0,
      has_quiz INTEGER DEFAULT 0,
      instructor_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (instructor_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS enrollments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      course_id INTEGER NOT NULL,
      progress INTEGER DEFAULT 0,
      enrolled_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (course_id) REFERENCES courses(id),
      UNIQUE(user_id, course_id)
    );

    CREATE TABLE IF NOT EXISTS grades (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      course_id INTEGER NOT NULL,
      note REAL,
      coeff INTEGER DEFAULT 1,
      quiz_note REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (course_id) REFERENCES courses(id),
      UNIQUE(user_id, course_id)
    );

    CREATE TABLE IF NOT EXISTS quiz_results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      course_id INTEGER NOT NULL,
      score INTEGER NOT NULL,
      total INTEGER NOT NULL,
      note_on_20 REAL,
      completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (course_id) REFERENCES courses(id),
      UNIQUE(user_id, course_id)
    );

    CREATE TABLE IF NOT EXISTS schedule_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      day INTEGER NOT NULL,
      time TEXT NOT NULL,
      title TEXT NOT NULL,
      room TEXT,
      color TEXT DEFAULT '#00CFFF',
      course_id INTEGER,
      FOREIGN KEY (course_id) REFERENCES courses(id)
    );

    CREATE INDEX IF NOT EXISTS idx_enrollments_user_id ON enrollments(user_id);
    CREATE INDEX IF NOT EXISTS idx_enrollments_course_id ON enrollments(course_id);
    CREATE INDEX IF NOT EXISTS idx_grades_user_id ON grades(user_id);
    CREATE INDEX IF NOT EXISTS idx_grades_course_id ON grades(course_id);
    CREATE INDEX IF NOT EXISTS idx_quiz_results_user_id ON quiz_results(user_id);
    CREATE INDEX IF NOT EXISTS idx_quiz_results_course_id ON quiz_results(course_id);
    CREATE INDEX IF NOT EXISTS idx_courses_instructor_id ON courses(instructor_id);
  `);
}

function seedIfEmpty() {
  const userCount = db.prepare('SELECT COUNT(*) as c FROM users').get().c;
  if (userCount > 0) return; // Already seeded

  console.log('🌱 Seeding database...');
  const hash = bcrypt.hashSync('password123', 10);

  // --- Users ---
  const insertUser = db.prepare('INSERT INTO users (name, email, password, role, avatar, joined) VALUES (?,?,?,?,?,?)');
  const users = [
    ['Hamza El Idrissi',     'h.elidrissi@etu.ibntofail.ac.ma',  hash, 'student',    'HE', 'Sept 2024'],
    ['Fatima Zahra Ouali',   'f.ouali@etu.ibntofail.ac.ma',      hash, 'student',    'FO', 'Sept 2024'],
    ['Yassine Benchekroun',  'y.benchekroun@etu.ibntofail.ac.ma', hash, 'student',    'YB', 'Sept 2024'],
    ['Sara Amrani',          's.amrani@etu.ibntofail.ac.ma',      hash, 'student',    'SA', 'Sept 2024'],
    ['Mehdi Touhami',        'm.touhami@etu.ibntofail.ac.ma',     hash, 'student',    'MT', 'Sept 2024'],
    ['Prof. Saïd Tkatek',    'tkatek@ibntofail.ac.ma',            hash, 'instructor', 'ST', 'Sept 2023'],
    ['Admin',                'admin@ibntofail.ac.ma',             hash, 'admin',      'AD', 'Sept 2023']
  ];
  const insertMany = db.transaction((rows) => { for (const r of rows) insertUser.run(...r); });
  insertMany(users);

  // --- Courses ---
  const insertCourse = db.prepare('INSERT INTO courses (title, description, category, level, duration, modules, icon, color, rating, has_quiz, instructor_id) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
  const courses = [
    ['Intelligence Artificielle & Machine Learning', 'Deep learning, réseaux de neurones, NLP et computer vision avec PyTorch et TensorFlow.', 'IA', 'Avancé', '40h', 12, '🤖', '#00CFFF', 4.9, 1, 6],
    ['Big Data & Architecture Distribuée', 'Hadoop, Spark, Kafka et pipelines de données à grande échelle.', 'Big Data', 'Intermédiaire', '35h', 10, '📊', '#FFB020', 4.7, 1, 6],
    ['Cybersécurité & Ethical Hacking', 'Pentest, CTF, analyse de malwares et forensique numérique.', 'Sécurité', 'Avancé', '50h', 15, '🛡️', '#FF5470', 4.8, 1, 6],
    ['Développement Web & CMS', 'WordPress, Python Flask, HTML/CSS/JS — du prototype au déploiement.', 'Web', 'Débutant', '30h', 8, '💻', '#00E5A0', 4.6, 1, 6],
    ['Cloud Computing & DevOps', 'AWS, Docker, Kubernetes et CI/CD pipelines.', 'Cloud', 'Intermédiaire', '45h', 14, '☁️', '#A855F7', 4.8, 0, 6],
    ['Blockchain & Web3', 'Ethereum, Solidity, smart contracts et DeFi.', 'Blockchain', 'Avancé', '25h', 9, '⛓️', '#FF6B6B', 4.5, 0, 6]
  ];
  const insertCourses = db.transaction((rows) => { for (const r of rows) insertCourse.run(...r); });
  insertCourses(courses);

  // --- Enrollments ---
  const insertEnroll = db.prepare('INSERT INTO enrollments (user_id, course_id, progress) VALUES (?,?,?)');
  const enrollments = [
    [1,1,72],[1,2,45],[1,3,88],[1,4,30],
    [2,1,65],[2,2,50],[2,4,90],
    [3,2,40],[3,3,55],[3,5,20],
    [4,1,80],[4,3,60],[4,4,75],
    [5,1,35],[5,2,25]
  ];
  const insertEnrolls = db.transaction((rows) => { for (const r of rows) insertEnroll.run(...r); });
  insertEnrolls(enrollments);

  // --- Grades ---
  const insertGrade = db.prepare('INSERT INTO grades (user_id, course_id, note, coeff, quiz_note) VALUES (?,?,?,?,?)');
  const grades = [
    [1,1,17,4,18.5],[1,2,15.5,3,14],[1,3,18,4,19],[1,4,13,2,null],
    [2,1,18.5,4,19],[2,2,16,3,15],[2,4,17,2,18],
    [3,2,14,3,13],[3,3,15.5,4,16],[3,5,12,2,null],
    [4,1,16.5,4,17],[4,3,17,4,18],[4,4,14.5,2,15],
    [5,1,15,4,14.5],[5,2,13.5,3,12]
  ];
  const insertGrades = db.transaction((rows) => { for (const r of rows) insertGrade.run(...r); });
  insertGrades(grades);

  // --- Schedule Events ---
  const insertEvent = db.prepare('INSERT INTO schedule_events (day, time, title, room, color, course_id) VALUES (?,?,?,?,?,?)');
  const events = [
    [0,'09:00-11:00','IA & ML — Cours magistral','Salle A1','#00CFFF',1],
    [0,'14:00-16:00','Cybersécurité — TP Pentest','Labo Info 2','#FF5470',3],
    [1,'10:00-12:00','Big Data — Cours Spark','Amphi B','#FFB020',2],
    [2,'09:00-11:00','Dev Web & CMS — TP WordPress','Labo Info 1','#00E5A0',4],
    [2,'14:00-16:00','Quiz IA — Examen en ligne','Salle D3','#A855F7',1],
    [3,'11:00-13:00','Big Data — TP Hadoop','Labo Info 3','#FFB020',2],
    [4,'09:00-12:00','Cybersécurité — Projet CTF','Labo Sécurité','#FF5470',3]
  ];
  const insertEvents = db.transaction((rows) => { for (const r of rows) insertEvent.run(...r); });
  insertEvents(events);

  console.log('✅ Database seeded successfully!');
}

module.exports = { getDb };
