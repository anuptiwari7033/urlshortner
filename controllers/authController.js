const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.signupPage = (req, res) => res.render("signup");
exports.loginPage = (req, res) => res.render("login");

exports.signupUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body || {};
        if (![name, email, password].every((v) => typeof v === "string" && v.trim())) {
            return res.status(400).send("Name, email and password are required");
        }

        if (await User.findOne({ email })) {
            return res.status(409).send("An account with this email already exists");
        }

        await User.create({ name, email, password: await bcrypt.hash(password, 10) });
        res.redirect("/login");
    } catch (error) {
        next(error);
    }
};

exports.loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body || {};
        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).send("Email and password are required");
        }

        const user = await User.findOne({ email });
        // same reply for both cases, so nobody can check which emails are registered
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).send("Wrong email or password");
        }

        req.session.regenerate((error) => {
            if (error) return next(error);
            req.session.userId = user._id;
            res.redirect("/");
        });
    } catch (error) {
        next(error);
    }
};
