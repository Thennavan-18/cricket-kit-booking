function isLoggedIn(req, res, next) {
  return next();
}

function isAdmin(req, res, next) {
  return next();
}

module.exports = { isLoggedIn, isAdmin };