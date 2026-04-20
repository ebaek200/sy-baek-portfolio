const express = require('express');
const path = require('path');
const compression = require('compression');
const session = require('express-session');
const Database = require('better-sqlite3');
const { marked } = require('marked');
const hljs = require('highlight.js');

const app = express();
const PORT = process.env.PORT || 3000;

// ── DB ──
const db = new Database(path.join(__dirname, 'database', 'sy-baek.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize DB
const schema = require('fs').readFileSync(path.join(__dirname, 'database', 'schema.sql'), 'utf8');
db.exec(schema);

// ── Marked config ──
marked.setOptions({
  highlight: (code, lang) => {
    if (lang && hljs.getLanguage(lang)) {
      return hljs.highlight(code, { language: lang }).value;
    }
    return hljs.highlightAuto(code).value;
  },
  breaks: true,
  gfm: true
});

// ── Middleware ──
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'sy-baek-secret-' + Date.now(),
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }
}));

// ── View engine ──
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ── i18n ──
const i18n = require('./middleware/i18n');

app.use((req, res, next) => {
  const lang = req.query.lang || req.session.lang || 'ko';
  req.session.lang = lang;
  res.locals.lang = lang;
  res.locals.t = i18n[lang] || i18n.ko;
  res.locals.user = req.session.user || null;
  res.locals.currentPath = req.path;
  res.locals.marked = marked;
  next();
});

// ── Routes ──
app.use('/', require('./routes/home')(db));
app.use('/theory', require('./routes/theory')(db));
app.use('/practice', require('./routes/practice')(db));
app.use('/claude', require('./routes/claude')(db));
app.use('/portfolio', require('./routes/portfolio')(db));
app.use('/community', require('./routes/community')(db));
app.use('/qna', require('./routes/qna')(db));
app.use('/about', require('./routes/about')(db));

// ── 404 ──
app.use((req, res) => {
  res.status(404).render('404');
});

// ── Start ──
app.listen(PORT, () => {
  console.log(`sy-baek running on port ${PORT}`);
});
