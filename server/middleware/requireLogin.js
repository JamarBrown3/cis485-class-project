// the middleware is used to protect routes that require the user to be logged in.

// Runs before every protected page. Logged in → continue. Not → go to /login.
export default function requireLogin(req, res, next) {
  // Tell the browser not to keep a copy of protected
  // Back after logging out can't show them again (test 11).

  res.set("Cache-Control", "no-store");

  if (!req.session.userid) {
    return res.redirect("/login");
  }
  return next();
}
