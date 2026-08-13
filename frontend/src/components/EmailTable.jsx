import { Link } from "react-router-dom";
import "./EmailTable.css";

const EmailTable = ({ emails }) => {

  if (emails.length === 0) {
    return (
      <div className="empty-table">

        <h2>No Emails Found</h2>

        <p>
          Connect your Gmail account and analyze your inbox to
          see emails here.
        </p>

      </div>
    );
  }

  return (

    <div className="email-table">

      <table>

        <thead>

          <tr>

            <th>Sender</th>

            <th>Subject</th>

            <th>Risk</th>

            <th>Confidence</th>

            <th>Date</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {emails.map((email) => (

            <tr key={email._id}>

              <td>{email.from}</td>

              <td className="subject">
                {email.subject}
              </td>

              <td>

                <span
                  className={`risk-badge ${email.aiRisk.replace(/\s/g, "")}`}
                >
                  {email.aiRisk}
                </span>

              </td>

              <td>

                {email.confidence}%

              </td>

              <td>

                {new Date(email.date).toLocaleDateString()}

              </td>

              <td>

                <Link
                  className="view-btn"
                  to={`/emails/${email._id}`}
                >
                  View
                </Link>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
};

export default EmailTable;