const controller = require('../controllers/game.controller');

module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header('Access-Control-Allow-Headers', 'Origin, Content-Type, Accept');
    next();
  });
  app.post('/api/game/nextturn', controller.nextTurn);
  app.post('/api/game/startgame', controller.startGame);
  app.post('/api/game/sigin', controller.signInGame);
};
