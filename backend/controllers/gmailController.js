const { connectGmail, fetchEmails } = require("../services/gmailService");
const analyzeWithAI = require("../services/groqService");
const Email = require("../models/Email");
const analyzeEmail = require("../utils/phishingRules");
const { getIO } = require("../socket");

/* ============================
   CONNECT GMAIL
============================ */

const connectAccount = async (req, res) => {

    try {

        const { email, appPassword } = req.body;

        const result = await connectGmail(email, appPassword);

        if (!result.success) {

            return res.status(400).json(result);

        }

        res.json(result);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

/* ============================
   FETCH & ANALYZE EMAILS
============================ */

const fetchInbox = async (req, res) => {

    const io = getIO();

    try {

        const {

            email,

            appPassword,

            limit,

        } = req.body;

        // Connecting

        io.emit("progress", {

            stage: "connecting",

            message: "Connecting to Gmail..."

        });

        // Fetch emails

        const emails = await fetchEmails(

            email,

            appPassword,

            limit

        );

        const totalEmails = emails.length;

        io.emit("progress", {

            stage: "connected",

            message: "Gmail connected successfully."

        });

        io.emit("progress", {

            stage: "fetching",

            current: totalEmails,

            total: totalEmails,

            message: `Fetched ${totalEmails} emails.`

        });

        // Remove previous scan

        await Email.deleteMany({

            user: req.user.id,

        });

        const savedEmails = [];

        let current = 0;

        // Analyze Emails

        for (const mail of emails) {

            current++;

            io.emit("progress", {

                stage: "analyzing",

                current,

                total: totalEmails,

                message: `Analyzing email ${current} of ${totalEmails}`

            });

            // Rule-Based Analysis

            const analysis = analyzeEmail(mail);

            let aiAnalysis;

            // Only send suspicious emails to AI

            if (analysis.score >= 40) {

                aiAnalysis = await analyzeWithAI(mail);

            } else {

                aiAnalysis = {

                    score: analysis.score,

                    risk: analysis.riskLevel,

                    confidence: 100,

                    detectedIndicators: analysis.reasons,

                    reason:
                        "This email appears safe based on the rule-based phishing detection engine. AI analysis was skipped to improve performance and reduce API usage.",

                    recommendation:
                        "No immediate action is required."

                };

            }

            // Save Email

            const newEmail = await Email.create({

                user: req.user.id,

                from: mail.from,

                subject: mail.subject,

                body: mail.body,

                date: mail.date,

                // Rule-Based

                riskScore: analysis.score,

                riskLevel: analysis.riskLevel,

                reasons: analysis.reasons,

                // AI

                aiScore: aiAnalysis.score,

                aiRisk: aiAnalysis.risk,

                confidence: aiAnalysis.confidence,

                detectedIndicators: aiAnalysis.detectedIndicators,

                aiReason: aiAnalysis.reason,

                recommendedAction: aiAnalysis.recommendation,

            });

            savedEmails.push(newEmail);

        }

        // Finished

        io.emit("completed", {

            total: totalEmails,

            message: `All ${totalEmails} emails analyzed successfully.`

        });

        res.json({

            success: true,

            message: "Emails fetched and analyzed successfully.",

            count: savedEmails.length,

            emails: savedEmails,

        });

    } catch (error) {

        console.error(error);

        io.emit("progress", {

            stage: "error",

            message: error.message,

        });

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/* ============================
   DISCONNECT GMAIL
============================ */

const disconnectAccount = async (req, res) => {

    try {

        // Delete all analyzed emails

        await Email.deleteMany({

            user: req.user.id,

        });

        res.json({

            success: true,

            message: "Gmail disconnected successfully."

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/* ============================
   EXPORTS
============================ */

module.exports = {

    connectAccount,

    fetchInbox,

    disconnectAccount,

};