import { Link } from "react-router-dom";
import "./RecentEmails.css";

const RecentEmails = ({ emails }) => {
  return (
    <div className="recent-emails">

      <div className="recent-header">

        <h2>Recent Emails</h2>

        <Link to="/emails">
          View All
        </Link>

      </div>

      {emails.length === 0 ? (

        <div className="empty-state">
          No emails analyzed yet.
        </div>

      ) : (

        emails.slice(0, 5).map((email) => (

          <div
            key={email._id}
            className="recent-email-card"
          >

            <div>

              <h4>{email.from}</h4>

              <p>{email.subject}</p>

            </div>

            <div>

              <span className={`risk ${email.aiRisk.replace(/\s/g, "")}`}>
                {email.aiRisk}
              </span>

            </div>

          </div>

        ))

      )}

    </div>
  );
};

export default RecentEmails;