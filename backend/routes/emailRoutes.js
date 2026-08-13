const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getEmails,
  getEmailById,
} = require("../controllers/emailController");

router.get("/", protect, getEmails);

router.get("/:id", protect, getEmailById);

module.exports = router;