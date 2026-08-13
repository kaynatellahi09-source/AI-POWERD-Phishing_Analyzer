import "./AnalyticsCards.css";

const AnalyticsCards = ({ emails }) => {
  const total = emails.length;

  const averageScore =
    total > 0
      ? (
          emails.reduce(
            (sum, email) => sum + (email.aiScore || 0),
            0
          ) / total
        ).toFixed(1)
      : 0;

  const averageConfidence =
    total > 0
      ? (
          emails.reduce(
            (sum, email) => sum + (email.confidence || 0),
            0
          ) / total
        ).toFixed(1)
      : 0;

  const threats = emails.filter(
    (email) =>
      email.aiRisk === "Suspicious" ||
      email.aiRisk === "High Risk" ||
      email.aiRisk === "Critical"
  ).length;

  const threatPercentage =
    total > 0
      ? ((threats / total) * 100).toFixed(1)
      : 0;

  return (
    <div className="analytics-cards">
      <div className="analytics-card">
        <h3>Total Emails</h3>
        <h2>{total}</h2>
      </div>

      <div className="analytics-card">
        <h3>Average AI Score</h3>
        <h2>{averageScore}</h2>
      </div>

      <div className="analytics-card">
        <h3>Average Confidence</h3>
        <h2>{averageConfidence}%</h2>
      </div>

      <div className="analytics-card">
        <h3>Threat Percentage</h3>
        <h2>{threatPercentage}%</h2>
      </div>
    </div>
  );
};

export default AnalyticsCards;