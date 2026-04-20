const express = require('express');
const render = require('../middleware/render');

module.exports = (db) => {
  const router = express.Router();

  router.get('/', (req, res) => {
    const threads = db.prepare('SELECT t.*, u.username FROM threads t LEFT JOIN users u ON t.author_id = u.id ORDER BY t.created_at DESC').all();
    render(res, 'community/index', { threads, pageTitle: res.locals.t.nav.community });
  });

  return router;
};
