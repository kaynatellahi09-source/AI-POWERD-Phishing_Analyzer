import "./TopSenders.css";

const TopSenders = ({ emails }) => {

  const senderCounts = {};

  emails.forEach((email) => {

    if (!email.from) return;

    senderCounts[email.from] =
      (senderCounts[email.from] || 0) + 1;

  });

  const senders = Object.entries(senderCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  return (

    <div className="analytics-panel">

      <h2>Top Senders</h2>

      {senders.length === 0 ? (

        <div className="empty-message">

          No senders available.

        </div>

      ) : (

        senders.map(([sender, count]) => (

          <div
            className="sender-row"
            key={sender}
          >

            <div className="sender-info">

              <span className="sender-name">

                {sender}

              </span>

            </div>

            <strong>

              {count}

            </strong>

          </div>

        ))

      )}

    </div>

  );

};

export default TopSenders;