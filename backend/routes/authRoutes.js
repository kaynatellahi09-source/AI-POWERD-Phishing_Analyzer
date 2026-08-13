const express = require("express");

const {

  register,

  login,

  checkUsername,

  checkEmail,

} = require("../controllers/authController");

const router = express.Router();

// Authentication

router.post("/register", register);

router.post("/login", login);

// Live Validation

router.get("/check-username/:username", checkUsername);

router.get("/check-email/:email", checkEmail);

module.exports = router;