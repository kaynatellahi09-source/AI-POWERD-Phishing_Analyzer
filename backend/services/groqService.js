const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const analyzeWithAI = async (email) => {

    try {

        const completion = await groq.chat.completions.create({

            model: "llama-3.1-8b-instant",
            temperature: 0,

            messages: [

                {
                    role: "system",
                    content: `
You are an expert Cybersecurity Analyst, Email Security Specialist, SOC Analyst and Threat Intelligence Expert.

Analyze ONLY the email provided.

Return ONLY valid JSON.

Never use markdown.

Never wrap JSON inside backticks.

Evaluate:

• Sender legitimacy
• Domain reputation
• Brand impersonation
• Spoofing
• Subject urgency
• Credential requests
• Financial scams
• Social engineering
• Suspicious links
• Dangerous attachments
• Grammar
• Professional formatting
• Trustworthiness

Risk Score:

0-10 = Safe
11-25 = Slightly Suspicious
26-40 = Low Risk
41-60 = Moderately Suspicious
61-75 = Suspicious
76-90 = High Risk
91-100 = Critical

Risk MUST be exactly one of:

Safe
Slightly Suspicious
Low Risk
Moderately Suspicious
Suspicious
High Risk
Critical

Return exactly:

{
  "score":0,
  "risk":"",
  "confidence":0,
  "detectedIndicators":[],
  "reason":"",
  "recommendation":""
}
`
                },

                {

                    role: "user",

                    content: `
EMAIL

Sender:
${email.from}

Subject:
${email.subject}

Body:
${email.body}
`

                }

            ]

        });

        let response = completion.choices[0].message.content;

        console.log("\n========== GROQ RESPONSE ==========\n");

        console.log(response);

        console.log("\n===================================\n");

        response = response
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        const jsonMatch = response.match(/\{[\s\S]*\}/);

        if (!jsonMatch) {

            throw new Error("Groq did not return valid JSON.");

        }

        const parsed = JSON.parse(jsonMatch[0]);

        return {

            score: Number(parsed.score) || 0,

            risk: parsed.risk || "Unknown",

            confidence: Number(parsed.confidence) || 0,

            detectedIndicators: Array.isArray(parsed.detectedIndicators)
                ? parsed.detectedIndicators
                : [],

            reason:
                parsed.reason ||
                "No explanation was returned.",

            recommendation:
                parsed.recommendation ||
                "No recommendation provided."

        };

    } catch (error) {

        console.error("\n========== GROQ ERROR ==========\n");

        console.error(error.message);

        console.error("\n===============================\n");

        // Handle rate limit separately
        if (
            error.status === 429 ||
            error.code === "rate_limit_exceeded" ||
            error.message?.toLowerCase().includes("rate limit")
        ) {

            return {

                score: 0,

                risk: "AI Unavailable",

                confidence: 0,

                detectedIndicators: [],

                reason:
                    "Groq AI daily token limit has been reached. Rule-based analysis is being used instead.",

                recommendation:
                    "Please try AI analysis again after the API limit resets."

            };

        }

        // Generic fallback
        return {

            score: 0,

            risk: "AI Unavailable",

            confidence: 0,

            detectedIndicators: [],

            reason:
                "AI analysis is temporarily unavailable. The application will continue using rule-based phishing detection.",

            recommendation:
                "Review the rule-based analysis and try AI analysis again later."

        };

    }

};

module.exports = analyzeWithAI;