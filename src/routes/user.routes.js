const {authJWT} = require('../middlewares');
const path = require('path');
const {verifyToken} = require('../middlewares/authJWT');

module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header('Access-Control-Allow-Headers', 'Origin, Content-Type, Accept');
    next();
  });

  app.get(['/', '/home'], (req, res) => {
    res.render(path.resolve('views/pages/index'));
  });

  app.get('/play', (req, res) => {
    let isLoggedIn;
    if (verifyToken(req, res) !== 200) {
      isLoggedIn = false;
    } else {
      isLoggedIn = true;
    }
    res.render(path.resolve('views/pages/game'), {isLoggedIn: isLoggedIn});
  });

  app.get('/profile', (req, res) => {
    if (verifyToken(req, res) !== 200) {
      req.session.route = '/profile';
      res.redirect('/auth?loginmethod=signin');
    } else {
      res.render(path.resolve('views/pages/profile'));
    }
  });

  app.get(['/auth', '/authentication'], (req, res) => {
    const errors = req.session.error;
    req.session.error = undefined;
    res.render(path.resolve('views/pages/auth'), {
      loginMethod: req.query.loginmethod,
      errors: errors,
    });
  });

  app.get('/testerror', (req, res) => {
    console.log('hit testerror');
    const error = new Error('message');
    error.code = '423';
    throw error;
  });
};
