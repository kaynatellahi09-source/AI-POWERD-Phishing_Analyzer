import "./DashboardStats.css";

const DashboardStats = ({ stats }) => {

  const cards = [
    {
      title: "Total Emails",
      value: stats.total,
      className: ""
    },
    {
      title: "Safe",
      value: stats.safe,
      className: "safe"
    },
    {
      title: "Slightly Suspicious",
      value: stats.slightlySuspicious,
      className: "slightly"
    },
    {
      title: "Low Risk",
      value: stats.lowRisk,
      className: "low"
    },
    {
      title: "Moderately Suspicious",
      value: stats.moderatelySuspicious,
      className: "moderate"
    },
    {
      title: "Suspicious",
      value: stats.suspicious,
      className: "warning"
    },
    {
      title: "High Risk",
      value: stats.highRisk,
      className: "danger"
    },
    {
      title: "Critical",
      value: stats.critical,
      className: "critical"
    }
  ];

  return (
    <div className="stats-grid">

      {cards.map((card) => (

        <div
          className="stats-card"
          key={card.title}
        >

          <div className="stats-title">
            {card.title}
          </div>

          <div className={`stats-number ${card.className}`}>
            {card.value}
          </div>

          <div className="stats-subtitle">
            AI Analysis
          </div>

        </div>

      ))}

    </div>
  );
};

export default DashboardStats;