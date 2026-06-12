const express = require('express');
const router = express.Router();
const User = require('../models/user');
const passport = require('passport');
const { saveRedirectUrl } = require('../middleware.js');
const UserController = require('../controller/users.js');

//signup form

router
    .route('/signup')
    .get(UserController.renderSignup)
    .post(UserController.submitSignup);

//login form
router
    .route('/login')
    .get(UserController.renderLogin)
    .post(saveRedirectUrl,
        passport.authenticate('local',
        { failureRedirect:'/login',
        failureFlash: true,
        }),
        UserController.login)

//logout 
router.get('/logout',UserController.logOut);


module.exports = router;
