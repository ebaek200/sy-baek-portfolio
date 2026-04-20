const ejs = require('ejs');
const fs = require('fs');
const path = require('path');

const layoutPath = path.join(__dirname, '..', 'views', 'layout.ejs');
const layoutTpl = fs.readFileSync(layoutPath, 'utf8');

module.exports = function renderPage(res, viewName, data = {}) {
  const viewPath = path.join(__dirname, '..', 'views', viewName + '.ejs');
  const viewTpl = fs.readFileSync(viewPath, 'utf8');
  const locals = { ...res.locals, ...data };
  const body = ejs.render(viewTpl, locals);
  const html = ejs.render(layoutTpl, { ...locals, body });
  res.send(html);
};
