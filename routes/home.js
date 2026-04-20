const express = require('express');
const render = require('../middleware/render');

module.exports = (db) => {
  const router = express.Router();

  router.get('/', (req, res) => {
    const articles = db.prepare('SELECT * FROM articles WHERE published = 1 ORDER BY created_at DESC LIMIT 6').all();
    const projects = db.prepare("SELECT * FROM articles WHERE category = 'portfolio' AND published = 1 ORDER BY created_at DESC LIMIT 3").all();
    const stats = {
      articles: db.prepare('SELECT COUNT(*) as c FROM articles WHERE published = 1').get().c,
      projects: db.prepare("SELECT COUNT(*) as c FROM articles WHERE category = 'portfolio' AND published = 1").get().c,
      categories: db.prepare('SELECT COUNT(DISTINCT category) as c FROM articles WHERE published = 1').get().c
    };
    render(res, 'home', { articles, projects, stats, pageTitle: '' });
  });

  return router;
};
