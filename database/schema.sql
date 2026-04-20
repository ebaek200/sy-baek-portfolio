CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE,
  password_hash TEXT,
  github_id TEXT,
  avatar TEXT DEFAULT '/images/default-avatar.svg',
  role TEXT DEFAULT 'user',
  lang_pref TEXT DEFAULT 'ko',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS articles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  author_id INTEGER DEFAULT 1,
  category TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  title_ko TEXT NOT NULL,
  title_en TEXT DEFAULT '',
  title_zh TEXT DEFAULT '',
  title_hi TEXT DEFAULT '',
  content_ko TEXT NOT NULL,
  content_en TEXT DEFAULT '',
  content_zh TEXT DEFAULT '',
  content_hi TEXT DEFAULT '',
  tags TEXT DEFAULT '[]',
  thumbnail TEXT DEFAULT '',
  views INTEGER DEFAULT 0,
  published INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS threads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  author_id INTEGER DEFAULT 1,
  category TEXT DEFAULT 'general',
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  views INTEGER DEFAULT 0,
  replies_count INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS replies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  thread_id INTEGER NOT NULL,
  author_id INTEGER DEFAULT 1,
  content TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (thread_id) REFERENCES threads(id),
  FOREIGN KEY (author_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  author_id INTEGER DEFAULT 1,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  tags TEXT DEFAULT '[]',
  views INTEGER DEFAULT 0,
  votes INTEGER DEFAULT 0,
  solved INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question_id INTEGER NOT NULL,
  author_id INTEGER DEFAULT 1,
  content TEXT NOT NULL,
  votes INTEGER DEFAULT 0,
  is_accepted INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (question_id) REFERENCES questions(id),
  FOREIGN KEY (author_id) REFERENCES users(id)
);

-- 기본 관리자 계정
INSERT OR IGNORE INTO users (id, username, email, role) VALUES (1, 'sybaek', 'ebaek2002@naver.com', 'admin');
