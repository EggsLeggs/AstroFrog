const logRequest = (req, res, next) => {
  const {rawHeaders, httpVersion, method, url} = req;
  console.log(
    `\x1b[32m[+] REQUEST: \x1b[0m`,
    JSON.stringify({
      timestamp: Date.now(),
      rawHeaders,
      httpVersion,
      method,
      url,
    }),
  );
  next();
};

const logError = (err, req, res, next) => {
  console.error(`\x1b[31m[-] ERROR: \x1b[0m`, err);
  next(err);
};

module.exports = {logError, logRequest};
