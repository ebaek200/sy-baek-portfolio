const express = require('express');
const render = require('../middleware/render');

module.exports = (db) => {
  const router = express.Router();

  router.get('/', (req, res) => {
    render(res, 'about', { pageTitle: res.locals.t.nav.about });
  });

  return router;
};
