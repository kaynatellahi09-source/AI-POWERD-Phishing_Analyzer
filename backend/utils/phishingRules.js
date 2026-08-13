const analyzeEmail = (email) => {
  let score = 0;
  let reasons = [];

  const body = (email.body || "").toLowerCase();
  const subject = (email.subject || "").toLowerCase();
  const from = (email.from || "").toLowerCase();

  // ==========================
  // Urgency & Fear
  // ==========================

  const urgentWords = [
    "urgent",
    "immediately",
    "act now",
    "limited time",
    "last chance",
    "expired",
    "expire",
    "deadline",
    "verify now",
    "security alert",
    "account suspended",
    "account locked",
    "confirm now",
    "attention required"
  ];

  urgentWords.forEach((word) => {
    if (body.includes(word) || subject.includes(word)) {
      score += 8;
      reasons.push(`Urgency detected: "${word}"`);
    }
  });

  // ==========================
  // Credential Theft
  // ==========================

  const credentialWords = [
    "password",
    "otp",
    "verification code",
    "security code",
    "login",
    "username",
    "credential",
    "pin",
    "authentication"
  ];

  credentialWords.forEach((word) => {
    if (body.includes(word)) {
      score += 10;
      reasons.push(`Credential request: "${word}"`);
    }
  });

  // ==========================
  // Financial Scams
  // ==========================

  const paymentWords = [
    "payment",
    "invoice",
    "refund",
    "bank",
    "credit card",
    "debit card",
    "wire transfer",
    "gift card",
    "paypal",
    "transaction"
  ];

  paymentWords.forEach((word) => {
    if (body.includes(word)) {
      score += 10;
      reasons.push(`Financial keyword: "${word}"`);
    }
  });

  // ==========================
  // Crypto Scams
  // ==========================

  const cryptoWords = [
    "bitcoin",
    "btc",
    "ethereum",
    "eth",
    "crypto",
    "usdt",
    "wallet"
  ];

  cryptoWords.forEach((word) => {
    if (body.includes(word)) {
      score += 12;
      reasons.push(`Cryptocurrency mention: "${word}"`);
    }
  });

  // ==========================
  // Generic Greetings
  // ==========================

  const greetings = [
    "dear customer",
    "dear user",
    "dear client",
    "valued customer"
  ];

  greetings.forEach((greet) => {
    if (body.includes(greet)) {
      score += 6;
      reasons.push(`Generic greeting: "${greet}"`);
    }
  });

  // ==========================
  // Suspicious Domains
  // ==========================

  const suspiciousDomains = [
    ".ru",
    ".tk",
    ".xyz",
    ".top",
    ".gq",
    ".cf",
    ".ml"
  ];

  suspiciousDomains.forEach((domain) => {
    if (from.includes(domain)) {
      score += 20;
      reasons.push(`Suspicious sender domain: ${domain}`);
    }
  });

  // ==========================
  // URL Shorteners
  // ==========================

  const shorteners = [
    "bit.ly",
    "tinyurl",
    "t.co",
    "goo.gl",
    "is.gd",
    "ow.ly"
  ];

  shorteners.forEach((url) => {
    if (body.includes(url)) {
      score += 18;
      reasons.push(`Shortened URL: ${url}`);
    }
  });

  // ==========================
  // Too Many Links
  // ==========================

  const links = body.match(/https?:\/\/[^\s]+/g);

  if (links && links.length >= 3) {
    score += 15;
    reasons.push(`Contains ${links.length} links`);
  }

  // ==========================
  // Dangerous Attachments
  // ==========================

  const attachmentWords = [
    ".zip",
    ".rar",
    ".exe",
    ".scr",
    ".bat",
    ".cmd",
    ".js",
    ".vbs",
    ".docm",
    ".xlsm",
    ".iso"
  ];

  attachmentWords.forEach((file) => {
    if (body.includes(file)) {
      score += 20;
      reasons.push(`Dangerous attachment: ${file}`);
    }
  });

  // ==========================
  // Threat Keywords
  // ==========================

  const threats = [
    "suspended",
    "locked",
    "disabled",
    "terminated",
    "unauthorized",
    "fraud",
    "breach",
    "compromised"
  ];

  threats.forEach((word) => {
    if (body.includes(word) || subject.includes(word)) {
      score += 8;
      reasons.push(`Threat language: "${word}"`);
    }
  });

  // ==========================
  // Call To Action
  // ==========================

  const callToAction = [
    "click here",
    "download",
    "open attachment",
    "confirm account",
    "verify account",
    "reset password",
    "sign in"
  ];

  callToAction.forEach((word) => {
    if (body.includes(word)) {
      score += 10;
      reasons.push(`Action request: "${word}"`);
    }
  });

  // ==========================
  // Brand Impersonation
  // ==========================

  const brands = [
    "google",
    "microsoft",
    "amazon",
    "paypal",
    "apple",
    "netflix",
    "github",
    "facebook",
    "instagram"
  ];

  brands.forEach((brand) => {
    if (
      (subject.includes(brand) || body.includes(brand)) &&
      !from.includes(brand)
    ) {
      score += 15;
      reasons.push(`Possible impersonation of ${brand}`);
    }
  });

  // ==========================
  // Normalize Score
  // ==========================

  score = Math.min(score, 100);

  // ==========================
  // Risk Levels
  // ==========================

  let riskLevel = "";

  if (score <= 10) {
    riskLevel = "Safe";
  } else if (score <= 25) {
    riskLevel = "Slightly Suspicious";
  } else if (score <= 40) {
    riskLevel = "Low Risk";
  } else if (score <= 60) {
    riskLevel = "Moderately Suspicious";
  } else if (score <= 75) {
    riskLevel = "Suspicious";
  } else if (score <= 90) {
    riskLevel = "High Risk";
  } else {
    riskLevel = "Critical";
  }

  return {
    score,
    riskLevel,
    reasons,
  };
};

module.exports = analyzeEmail;