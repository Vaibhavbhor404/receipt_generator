// Middleware to protect routes — only logged-in users can access them
function isLoggedIn(req, res, next) {
  if (req.session.user) {
    return next(); // user is logged in, continue
  }
  req.flash('error', 'Please log in to access this page.');
  res.redirect('/login');
}

module.exports = { isLoggedIn };
