const express = require('express');
const cookieSession = require('cookie-session');

const db = require('./src/models');
const dbConfig = require('./src/configs/db.config.js');

const {errors, requestLog} = require('./src/middlewares');

const app = express();
const PORT = process.env.PORT || 5000;

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(__dirname + '/public'));
app.use(
  cookieSession({
    name: 'astrofrog-session',
    secret: 'AVERYSECRETCOOKIE',
    httpOnly: true,
  }),
);

db.mongoose
  .connect(
    `mongodb+srv://${dbConfig.USERNAME}:${dbConfig.PASSWORD}@${dbConfig.HOST}/${dbConfig.DB}`,
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    },
  )
  .then(() => {
    console.log('Successfully connect to MongoDB.');
  })
  .catch((err) => {
    console.error('Connection error', err);
    process.exit();
  });

app.use((req, res, next) => {
  if (req.path.substring(0) == '/' && req.path.length > 1) {
    const query = req.url.slice(req.path.length);
    res.redirect(301, req.path.slice(0, -1) + query);
  } else {
    next();
  }
});

app.use(requestLog.logRequest);

// routes
require('./src/routes/auth.routes')(app);
require('./src/routes/game.routes')(app);
require('./src/routes/profile.routes')(app);
require('./src/routes/stats.routes')(app);
require('./src/routes/user.routes')(app);

app.use(errors.invalidPathHandler);
app.use(requestLog.logError);
app.use(errors.errorResponder);

app.listen(PORT, () => {
  console.log(`App is listening on port ${PORT}.`);
});
