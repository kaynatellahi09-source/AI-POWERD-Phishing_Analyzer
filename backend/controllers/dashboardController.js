const Email = require("../models/Email");

const getDashboard = async (req, res) => {
  try {

    const emails = await Email.find({
      user: req.user.id,
    });

    const totalEmails = emails.length;

    const safe = emails.filter(
      email => email.riskLevel === "Safe"
    ).length;

    const suspicious = emails.filter(
      email => email.riskLevel === "Suspicious"
    ).length;

    const highRisk = emails.filter(
      email => email.riskLevel === "High Risk"
    ).length;

    res.json({
      totalEmails,
      safe,
      suspicious,
      highRisk,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  getDashboard,
};