const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync.js");

const userController = require("../controllers/user.js");

const {saveRedirectUrl} = require("../middleware.js");

router.route("/signup")
.get(userController.signupForm)
.post(wrapAsync(userController.signup));

router.route("/login")
.get(userController.loginForm)
.post(saveRedirectUrl,
    passport.authenticate('local', 
        { failureRedirect: '/login', 
            failureFlash:true}), 
        userController.login);


router.get('/logout', userController.logout);

module.exports = router;