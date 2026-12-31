
//Bringing the express
const express = require('express');
//Bringing the controller function
const authController = require("../controllers/auth.controller");
//Making the router , only for auth routes ...
const router = express.Router();
//   /api/auth/register POST -> give it to authController -> to userRegisterConrtoller fun 
router.post("/register" , authController.userRegisterController)
//   /api/auth/login POST -> userLoginController
router.post("/login" , authController.userLoginController)
//export the file for app.js 
module.exports = router;
