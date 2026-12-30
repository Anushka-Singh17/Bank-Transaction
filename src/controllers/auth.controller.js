//User model for Data Base
const userModel = require("../models/user.model");
//jwt tokens reuired
const jwt = require("jsonwebtoken");
//creating a fun for handling register routes
const userRegisterController = async (req, res) => {
  // taking the email , pasword , name
  const { email, password, name } = req.body;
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
  const user = await userModel.create({ email, password, name });
  // and now send it
  res.status(201).json({
    user: { id: user._id, email: user.email, name: user.name },
  });
  //making the jwt tokens
  const token = jwt.sign(
    {
      userId: user._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "3d",
    },
  );

  res.cookies("token", token);
  res.send(201).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });
};
//creating a fun for handling login routes
const userLoginController = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) {
    return res.send(401).json({
      message: "email or password is not valid !",
    });
  }

  const isValidPassword = await user.comparePassword(password);
  if (!isValidPassword) {
    res.send(401).json({
      message: "email or password is not valid !",
    });
  }

  const token = jwt.sign(
    {
      userId: user._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "3d",
    },
  );

  res.send("token", token);

  res.send(201).json({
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
};
