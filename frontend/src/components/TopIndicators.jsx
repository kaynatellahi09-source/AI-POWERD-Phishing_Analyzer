import "./TopIndicators.css";

const TopIndicators = ({ emails }) => {

  const indicatorCounts = {};

  emails.forEach((email) => {

    if (email.detectedIndicators) {

      email.detectedIndicators.forEach((indicator) => {

        indicatorCounts[indicator] =
          (indicatorCounts[indicator] || 0) + 1;

      });

    }

  });

  const indicators = Object.entries(indicatorCounts)
    .sort((a, b) => b[1] - a[1]);

  return (

    <div className="analytics-panel">

      <h2>Top Detected Indicators</h2>

      {indicators.length === 0 ? (

        <div className="empty-message">

          No indicators available.

        </div>

      ) : (

        indicators.map(([name, count]) => (

          <div
            className="indicator-row"
            key={name}
          >

            <span>{name}</span>

            <strong>{count}</strong>

          </div>

        ))

      )}

    </div>

  );

};

export default TopIndicators;