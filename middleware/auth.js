function isLoggedIn(req, res, next) {
  if (req.session.user) return next();
  console.log('Access denied — user not logged in, redirecting to login');
  req.flash('error', 'Please log in first.');
  res.redirect('/auth/login');
}

function isAdmin(req, res, next) {
  if (req.session.user && req.session.user.role === 'admin') return next();
  console.log('Access denied — user is not admin, redirecting to dashboard');
  req.flash('error', 'Access denied. Admins only.');
  res.redirect('/dashboard');
}

module.exports = { isLoggedIn, isAdmin };