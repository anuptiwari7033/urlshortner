const express = require("express");
const router = express.Router();
const {
    signupPage,
    signupUser,
    loginPage,
    loginUser
} = require("../controllers/authController");

router.get("/signup", signupPage);
router.post("/signup", signupUser);

router.get("/login", loginPage);
router.post("/login", loginUser);

module.exports = router;