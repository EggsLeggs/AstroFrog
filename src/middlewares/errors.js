const errorResponder = (err, req, res, next) => {
  if (res.headersSent) {
    err.code = null;
    return next(err);
  }
  res.render('pages/error', {
    errorCode: err.code,
  });
};

const invalidPathHandler = (req, res, next) => {
  const error = new Error('Cannot GET');
  error.code = '404';
  throw error;
};

module.exports = {errorResponder, invalidPathHandler};
