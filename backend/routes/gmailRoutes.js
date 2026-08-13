const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  connectAccount,
  fetchInbox,
  disconnectAccount,
} = require("../controllers/gmailController");

router.post("/connect", protect, connectAccount);
router.post("/fetch", protect, fetchInbox);
router.delete("/disconnect", protect, disconnectAccount);

module.exports = router;