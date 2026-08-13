const mongoose = require("mongoose");

const emailSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    from: {
      type: String,
    },

    subject: {
      type: String,
    },

    body: {
      type: String,
    },

    date: {
      type: Date,
    },

    riskScore: {
      type: Number,
      default: 0,
    },

    riskLevel: {
      type: String,
      default: "Safe",
    },

    reasons: {
    type: [String],
    default: [],
    },

    aiScore: {
    type: Number,
      default: 0,
   },

    aiRisk: {
      type: String,
      default: "",
    },

    confidence: {
  type: Number,
  default: 0,
},

detectedIndicators: {
  type: [String],
  default: [],
},

    aiReason: {
      type: String,
      default: "",
    },

    recommendedAction: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Email", emailSchema);