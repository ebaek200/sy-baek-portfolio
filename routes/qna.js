const express = require('express');
const render = require('../middleware/render');

module.exports = (db) => {
  const router = express.Router();

  router.get('/', (req, res) => {
    const questions = db.prepare('SELECT q.*, u.username FROM questions q LEFT JOIN users u ON q.author_id = u.id ORDER BY q.created_at DESC').all();
    render(res, 'qna/index', { questions, pageTitle: 'Q&A' });
  });

  return router;
};
