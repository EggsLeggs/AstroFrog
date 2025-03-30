const db = require('../models');
const User = db.user;

checkDuplicateUsernameOrEmail = (req, res, next) => {
  // Check if username exists
  User.findOne({
    username: req.body.username,
  }).exec((err, user) => {
    if (err) {
      const error = new Error(err);
      error.code = '500';
      throw error;
    }
    // If username already exists, redirect to signup page
    if (user) {
      req.session.error = 'Username Already Taken';
      return res.redirect('/auth?loginmethod=signup');
    }
    // Check if email already exists
    User.findOne({
      email: req.body.email,
    }).exec((err, user) => {
      if (err) {
        const error = new Error(err);
        error.code = '500';
        throw error;
      }
      // If email already exists, redirect to signup page
      if (user) {
        req.session.error = 'Email Already Signed Up';
        return res.redirect('/auth?loginmethod=signup');
      }
      // If username and email do not exist, continue to next middleware
      next();
    });
  });
};

checkInputLength = (req, res, next) => {
  // check if username, email, and password aren't empty
  // check if password is at least 12 characters long
  if (req.body.username === '') {
    req.session.error = 'Username Field Is Empty';
    return res.redirect('/auth?loginmethod=signup');
  } else if (req.body.email === '') {
    req.session.error = 'Email Field Is Empty';
    return res.redirect('/auth?loginmethod=signup');
  } else if (req.body.password === '') {
    req.session.error = 'Password Field Is Empty';
    return res.redirect('/auth?loginmethod=signup');
  } else if (req.body.password.length < 12) {
    req.session.error = 'Password Is Less Than 12 Characters';
    return res.redirect('/auth?loginmethod=signup');
  }
  next();
};

checkValidEmail = (req, res, next) => {
  // check if email is valid
  const re = /([-!#-'*+/-9=?A-Z^-~]+(\.[-!#-'*+/-9=?A-Z^-~]+)*|"([]!#-[^-~ \t]|(\\[\t -~]))+")@([-!#-'*+/-9=?A-Z^-~]+(\.[-!#-'*+/-9=?A-Z^-~]+)*|\[[\t -Z^-~]*])/i
  if (!re.test(req.body.email)) {
    req.session.error = 'Invalid Email Address';
    return res.redirect('/auth?loginmethod=signup');
  }
  next();
};

const verifySignUp = {
  checkDuplicateUsernameOrEmail,
  checkInputLength,
  checkValidEmail,
};

module.exports = verifySignUp;
