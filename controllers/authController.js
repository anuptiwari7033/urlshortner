const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Signup page
exports.signupPage = (req, res) => {
    res.render("signup");
};

// Signup logic
exports.signupUser = async (req, res) => {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
        name,
        email,
        password: hashedPassword
    });

    res.redirect("/login");
};

exports.loginPage = (req, res) => {
    res.render("login");
};

// Login logic
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.send("User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.send("Wrong password");

    req.session.userId = user._id;

    res.redirect("/");
};