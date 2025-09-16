PRAGMA foreign_keys = ON;

-- USERS
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  mobile TEXT,
  target_exam TEXT,
  preferred_language TEXT,
  role TEXT CHECK(role IN ('learner','educator')) NOT NULL DEFAULT 'learner',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- EDUCATORS
CREATE TABLE IF NOT EXISTS educators (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER UNIQUE,
  subjects TEXT,
  qualification TEXT,
  experience INTEGER,
  bio TEXT,
  rating REAL DEFAULT 0,
  is_verified INTEGER DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- COURSES
CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  educator_id INTEGER,
  target_exam TEXT,
  duration TEXT,
  language TEXT,
  price INTEGER,
  discounted_price INTEGER,
  rating REAL DEFAULT 0,
  type TEXT CHECK(type IN ('recorded','live')) DEFAULT 'recorded',
  thumbnail TEXT,
  FOREIGN KEY (educator_id) REFERENCES educators(id)
);

-- LESSONS
CREATE TABLE IF NOT EXISTS lessons (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT,
  duration INTEGER,
  order_index INTEGER,
  is_free INTEGER DEFAULT 0,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- LIVE CLASSES
CREATE TABLE IF NOT EXISTS live_classes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  educator_id INTEGER,
  scheduled_at DATETIME NOT NULL,
  duration INTEGER,
  max_students INTEGER,
  status TEXT DEFAULT 'scheduled',
  join_url TEXT,
  recording_available INTEGER DEFAULT 0,
  FOREIGN KEY (course_id) REFERENCES courses(id),
  FOREIGN KEY (educator_id) REFERENCES educators(id)
);

-- ENROLLMENTS
CREATE TABLE IF NOT EXISTS enrollments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  purchase_date DATE,
  expiry_date DATE,
  progress INTEGER DEFAULT 0,
  UNIQUE(user_id, course_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- WATCH HISTORY
CREATE TABLE IF NOT EXISTS watch_history (
  user_id INTEGER NOT NULL,
  lesson_id INTEGER NOT NULL,
  watched_duration INTEGER DEFAULT 0,
  total_duration INTEGER DEFAULT 0,
  completed INTEGER DEFAULT 0,
  last_watched_at DATETIME,
  PRIMARY KEY (user_id, lesson_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (lesson_id) REFERENCES lessons(id)
);

-- TESTS
CREATE TABLE IF NOT EXISTS tests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  type TEXT CHECK(type IN ('practice','mock','chapter')) DEFAULT 'mock',
  duration INTEGER,
  max_marks INTEGER,
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- TEST QUESTIONS
CREATE TABLE IF NOT EXISTS test_questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  test_id INTEGER NOT NULL,
  question TEXT NOT NULL,
  option1 TEXT, option2 TEXT, option3 TEXT, option4 TEXT,
  correct_option INTEGER CHECK(correct_option BETWEEN 1 AND 4),
  marks INTEGER DEFAULT 4,
  negative_marks INTEGER DEFAULT 1,
  FOREIGN KEY (test_id) REFERENCES tests(id) ON DELETE CASCADE
);

-- TEST ATTEMPTS
CREATE TABLE IF NOT EXISTS test_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  test_id INTEGER NOT NULL,
  score INTEGER,
  time_spent INTEGER,
  answers_json TEXT,
  attempted_at DATETIME,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (test_id) REFERENCES tests(id)
);

-- SUBSCRIPTION PLANS
CREATE TABLE IF NOT EXISTS subscriptions_plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  duration TEXT NOT NULL
);

-- SUBSCRIPTIONS
CREATE TABLE IF NOT EXISTS subscriptions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  plan_id INTEGER NOT NULL,
  status TEXT DEFAULT 'active',
  purchased_at DATETIME,
  expiry_date DATE,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (plan_id) REFERENCES subscriptions_plans(id)
);

-- STUDY MATERIALS
CREATE TABLE IF NOT EXISTS study_materials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL,
  title TEXT,
  type TEXT,
  url TEXT,
  size TEXT,
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- DOUBTS & ANSWERS (simplified)
CREATE TABLE IF NOT EXISTS doubts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  course_id INTEGER,
  lesson_id INTEGER,
  question TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS doubt_answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  doubt_id INTEGER NOT NULL,
  educator_id INTEGER,
  answer TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- REVIEWS
CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  rating INTEGER CHECK(rating BETWEEN 1 AND 5),
  review TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
