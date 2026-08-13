const Email = require("../models/Email");

// Get all emails
const getEmails = async (req, res) => {
  try {
    const emails = await Email.find({
      user: req.user.id,
    }).sort({ date: -1 });

    res.json({
      success: true,
      count: emails.length,
      emails,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get single email
const getEmailById = async (req, res) => {
  try {
    const email = await Email.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!email) {
      return res.status(404).json({
        message: "Email not found",
      });
    }

    res.json(email);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getEmails,
  getEmailById,
};