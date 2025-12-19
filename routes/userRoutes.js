const express = require("express");
const router = express.Router();

const {
    createUser,
    getUsers,
    getUser,
    updateUser,
    deleteUser
} = require("../controllers/userController");

// POST → Create User
router.post("/shorten", createUser);

// GET → All Users
//router.get("/", getUsers);

//GET → Single User
//router.get("/:shortId", getUser);

// PUT → Update User
// router.put("/:shortId", updateUser);

// // DELETE → Delete User
// router.delete("/:shortId", deleteUser);

module.exports = router;
