import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../services/api";
import "./EmailDetails.css";
import Layout from "../components/Layout";

const EmailDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [email, setEmail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmail();
  }, [id]);

  const loadEmail = async () => {
    try {
      const res = await api.get(`/emails/${id}`);
      setEmail(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load email.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="loading">
          Loading Email Analysis...
        </div>
      </Layout>
    );
  }

  if (!email) {
    return (
      <Layout>
        <div className="loading">
          Email details not found.
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="details-page">
        <h1>Email Analysis Report</h1>

        {/* Email Information */}
        <div className="section">
          <h2>Email Information</h2>
          <div className="info-grid">
            <div>
              <label>Sender</label>
              <p>{email.from}</p>
            </div>
            <div>
              <label>Subject</label>
              <p>{email.subject}</p>
            </div>
            <div>
              <label>Date</label>
              <p>
                {email.date ? new Date(email.date).toLocaleString() : "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* AI Statistics */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>AI Risk</h3>
            <span
              className={`risk-badge ${email.aiRisk ? email.aiRisk.replace(/\s/g, "") : "Safe"}`}
            >
              {email.aiRisk || "N/A"}
            </span>
          </div>

          <div className="stat-card">
            <h3>AI Score</h3>
            <h2>{email.aiScore ?? 0}/100</h2>
          </div>

          <div className="stat-card">
            <h3>Confidence</h3>
            <h2>{email.confidence ?? 0}%</h2>
          </div>
        </div>

        {/* Rule-Based Analysis */}
        <div className="section">
          <h2>Rule-Based Analysis</h2>
          <p>
            <strong>Risk Score:</strong> {email.riskScore ?? "N/A"}
          </p>
          <p>
            <strong>Risk Level:</strong> {email.riskLevel ?? "N/A"}
          </p>
          <div className="tags">
            {email.reasons?.map((reason, index) => (
              <span key={index} className="tag">
                {reason}
              </span>
            ))}
          </div>
        </div>

        {/* AI Analysis */}
        <div className="section">
          <h2>AI Analysis</h2>
          <p className="paragraph">
            {email.aiReason || "No AI description provided."}
          </p>
        </div>

        {/* Detected Indicators */}
        <div className="section">
          <h2>Detected Indicators</h2>
          <div className="tags">
            {email.detectedIndicators?.map((indicator, index) => (
              <span key={index} className="tag">
                {indicator}
              </span>
            ))}
          </div>
        </div>

        {/* Recommendation */}
        <div className="recommendation">
          <h2>Recommended Action</h2>
          <p>
            {email.recommendedAction || "No specific recommendation available."}
          </p>
        </div>

        {/* Email Body */}
        <div className="section">
          <h2>Email Body</h2>
          <div className="email-body">
            {email.body || "No email body content available."}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EmailDetails;