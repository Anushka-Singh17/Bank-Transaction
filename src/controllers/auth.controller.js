const userModel = require("../models/user.model");

const userRegisterController = ((req , res)=> {
    const {email,password,name} = req.body;
    res.status(200).json({ email, name });
})

module.exports = {
    userRegisterController
}