const express = require('express');
const render = require('../middleware/render');

module.exports = (db) => {
  const router = express.Router();

  router.get('/', (req, res) => {
    const articles = db.prepare("SELECT * FROM articles WHERE category = 'portfolio' AND published = 1 ORDER BY created_at DESC").all();
    render(res, 'theory/index', { articles, pageTitle: res.locals.t.nav.portfolio });
  });

  router.get('/:slug', (req, res) => {
    const article = db.prepare("SELECT * FROM articles WHERE slug = ? AND category = 'portfolio'").get(req.params.slug);
    if (!article) return res.status(404).render('404');
    db.prepare('UPDATE articles SET views = views + 1 WHERE id = ?').run(article.id);
    article.views++;
    render(res, 'theory/show', { article, pageTitle: article.title_ko });
  });

  return router;
};
