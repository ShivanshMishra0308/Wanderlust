const express = require("express");    
const router = express.Router({ mergeParams: true });
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userControllers = require("../controllers/users.js");

router
  .route("/signup")
  .get(userControllers.renderSignupForm)
  .post(wrapAsync(userControllers.signup));

 router
  .route("/login")
  .get(userControllers.renderLoginForm)
  .post(
  saveRedirectUrl,
  passport.authenticate("local", {
  failureFlash: true,
  failureRedirect: "/login"
}), userControllers.login);

//logout route
router.get("/logout", userControllers.logout);

module.exports = router;