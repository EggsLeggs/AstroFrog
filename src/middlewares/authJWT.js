const {application} = require('express');
const jWT = require('jsonwebtoken');
const config = require('../configs/auth.config.js');
const db = require('../models');

const User = db.user;

verifyToken = (req, res, next) => {
  const token = req.session.token;
  if (!token) {
    return 403;
  }
  jWT.verify(token, config.secret, (err, decoded) => {
    if (err) {
      return 401;
    }
    req.session.userId = decoded.id;
  });
  return 200;
};

const authJWT = {
  verifyToken,
};

module.exports = authJWT;
