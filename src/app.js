//creation of express framework
const express = require("express");
//creation of cookies
const cookies = require("cookie-parser");
//bringing the auth routes
const authRouter = require("./routes/auth.routes");
//app is being created using express
const app = express();
//middleware -1(which will take the req from user and converts it into obj for node to understand)
app.use(express.json());
//using cookie-parser
app.use(cookies());
//what ever the req starts with /api/auth it will go to authRouter
app.use("/api/auth", authRouter);
//App is being exported so that server.js can use it
module.exports = app;
