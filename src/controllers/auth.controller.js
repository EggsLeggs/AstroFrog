const config = require('../configs/auth.config');
const db = require('../models');
const User = db.user;
const jWT = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// credit to guide used: https://www.bezkoder.com/node-js-express-login-mongodb/

exports.signin = (req, res) => {
  // get user from db with email of req.body.email
  User.findOne({
    email: req.body.email,
  }).exec((err, user) => {
    if (err) {
      const error = new Error(err);
      error.code = '500';
      throw error;
    }
    // if user is not found, redirect to signin page
    if (!user) {
      req.session.error = 'User Not Found';
      return res.redirect('/auth?loginmethod=signin');
    }
    // if user is found, check if password is correct
    const passwordIsValid = bcrypt.compareSync(
      req.body.password,
      user.password,
    );
    // if password is incorrect, redirect to signin page
    if (!passwordIsValid) {
      req.session.error = 'Invalid Password';
      return res.redirect('/auth?loginmethod=signin');
    }
    // if password is correct, create a token
    const token = jWT.sign({id: user.id}, config.secret, {
      expiresIn: 172800, // 48 hours
    });
    req.session.token = token;
    // redirect to the route that the user was trying to access
    return res.redirect(req.session.route);
  });
};

exports.signup = (req, res) => {
  // create a new user with the information from req.body
  const user = new User({
    username: req.body.username,
    email: req.body.email,
    password: bcrypt.hashSync(req.body.password, 12),
  });
  // save the new user to the database
  user.save((err, user) => {
    if (err) {
      const error = new Error(err);
      error.code = '500';
      throw error;
    }
    user.save((err) => {
      // if error, throw error
      if (err) {
        const error = new Error(err);
        error.code = '500';
        throw error;
      }
      // if no error, create a token
      const token = jWT.sign({id: user.id}, config.secret, {
        expiresIn: 172800, // 48 hours
      });
      req.session.token = token;
      // redirect to the route that the user was trying to access
      return res.redirect(req.session.route);
    });
  });
};

exports.signout = async (req, res) => {
  try {
    // delete the token from the session
    req.session = null;
    return res.redirect('/home');
  } catch (err) {
    const error = new Error(err);
    error.code = '500';
    throw error;
  }
};
