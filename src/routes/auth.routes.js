
//Bringing the express
const express = require('express');
//Bringing the controller function
const authController = require("../controllers/auth.controller");
//Making the router , only for auth routes ...
const router = express.Router();
//   /api/auth/register POST -> give it to authController -> to userRegisterConrtoller fun 
router.post("/register" , authController.userRegisterController)
//export the file for app.js 
module.exports = router;
