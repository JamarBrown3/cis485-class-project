import Login from "../classes/Login.js";

// GET /login: show the login form.
export function showLogin(req, res) {
  if (req.session.userid) return res.redirect("/products"); // already logged in
  const message = req.query.registered ? "Account created. Please log in." : "";
  res.render("login", { title: "Login", error: "", message, userid: "" });
}

// POST /login: check the userid and password.
export async function login(req, res, next) {
  const userid = (req.body.userid || "").trim();
  const password = req.body.password || "";

  // Check if the userid and password are correct.
  const correct =
    userid && password && (await new Login().checkPassword(userid, password));
  if (!correct) {
    return res.status(401).render("login", {
      title: "Login",
      error: "Wrong userid or password.",
      message: "",
      userid, // keep what they typed in the box
    });
  }

  // Start a brand new session for this user, then save who they are.
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.userid = userid;
    req.session.save((err2) => (err2 ? next(err2) : res.redirect("/products")));
  });
}

// GET /register: show the sign-up form.
export function showRegister(req, res) {
  res.render("register", {
    title: "Register",
    error: "",
    first: "",
    last: "",
    userid: "",
  });
}

// POST /register: create the account.
export async function register(req, res, next) {
  const first = (req.body.first || "").trim();
  const last = (req.body.last || "").trim();
  const userid = (req.body.userid || "").trim();
  const password = req.body.password || "";
  const password2 = req.body.password2 || "";

  // Sends the form back with an error and what they already typed.
  const showError = (status, error) => {
    res
      .status(status)
      .render("register", { title: "Register", error, first, last, userid });
  };
  // if first name or last name or userid or password is missing, show an error.
  if (!first || !last || !userid || !password)
    return showError(400, "All fields are required.");
  // if the passwords don't match, show an error.
  if (password !== password2)
    return showError(400, "The passwords don't match.");

  // try to add the user to the database.
  const added = await new Login().addUser(userid, password, first, last);
  if (!added) return showError(409, "That userid is already taken.");

  res.redirect("/login?registered=1");
}

// GET /logout: end the session and go back to login.

export function logout(req, res, next) {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/login");
  });
}
