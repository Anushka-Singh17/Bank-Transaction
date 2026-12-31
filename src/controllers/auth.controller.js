//User model for Data Base
const userModel = require("../models/user.model");
//importing email.service.js
const emailService = require("../services/email.service");
//jwt tokens reuired
const jwt = require("jsonwebtoken");
//creating a fun for handling register routes
const userRegisterController = async (req, res) => {
  // taking the email , pasword , name
  const { email, password, name } = req.body || {};
  //checking whether it exists or not?
  const isExists = await userModel.findOne({ email });
  //if it exists  !
  if (isExists) {
    return res.status(422).json({
      message: "User already exists with this email",
      status: "failed",
    });
  }
  // else create a new user ...
  let user;
  try {
    user = await userModel.create({ email, password, name });
  } catch (err) {
    // missing name, short password etc. is the user's mistake -> 400
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message, status: "failed" });
    }
    throw err;
  }
  //making the jwt tokens
  const token = jwt.sign(
    {
      userId: user._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "5d",
    },
  );

  res.cookie("token", token, { httpOnly: true });
  // and now send it (only one response per request)
  res.status(201).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });

  await emailService.sendRegistrationEmail(user.email, user.name);
};
//creating a fun for handling login routes
const userLoginController = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({
      message: "email and password are required !",
    });
  }
  // password has select: false in the model, so ask for it here
  const user = await userModel.findOne({ email }).select("+password");
  if (!user) {
    return res.status(401).json({
      message: "Email or Password is not valid !",
    });
  }

  const isValidPassword = await user.comparePassword(password);
  if (!isValidPassword) {
    return res.status(401).json({
      message: "Email or Password is not valid !",
    });
  }

  const token = jwt.sign(
    {
      userId: user._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "2d",
    },
  );

  res.cookie("token", token, { httpOnly: true });

  res.status(200).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });
};
//export the fun
module.exports = {
  userRegisterController,
  userLoginController,
};
