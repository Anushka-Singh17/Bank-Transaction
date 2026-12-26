//
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

const userRegisterController = async (req, res) => {
    const { email, password, name } = req.body;

    const isExists = await userModel.findOne({ email });

    if (isExists) {
        return res.status(422).json({
            message: "User already exists with email",
            status: "failed"
        });
    }

    const user = await userModel.create({ email, password, name });

    res.status(201).json({
        user: { id: user._id, email: user.email, name: user.name }
    });

    const token = jwt.sign()
};

module.exports = {
    userRegisterController
};