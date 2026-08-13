console.log(process.env.GEMINI_API_KEY);
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const analyzeWithGemini = async (email) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const prompt = `
You are an expert cybersecurity analyst.

Analyze the following email for phishing.

Return ONLY valid JSON.

{
  "score": 0,
  "risk": "",
  "reason": "",
  "recommendation": ""
}

Email:

From:
${email.from}

Subject:
${email.subject}

Body:
${email.body}
`;

    const result = await model.generateContent(prompt);
    console.log("Raw Gemini response:");
    console.log(result.response.text());

    let response = result.response.text();

    // Remove markdown code fences if present
    response = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(response);

  } catch (error) {
console.error("Gemini Error:");
console.error(error);
console.error(error.message);

if (error.response) {
  console.error(error.response);
}
    return {
      score: 0,
      risk: "Unknown",
      reason: "Gemini analysis failed.",
      recommendation: "No recommendation available.",
    };
  }
};

module.exports = analyzeWithGemini;