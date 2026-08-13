import { useEffect, useState } from "react";

import "./Analytics.css";

import api from "../services/api";

import Sidebar from "../components/Sidebar";
import AnalyticsCards from "../components/AnalyticsCards";
import RiskPieChart from "../components/RiskPieChart";
import RiskBarChart from "../components/RiskBarChart";
import TopIndicators from "../components/TopIndicators";
import TopSenders from "../components/TopSenders";

import exportPdf from "../utils/exportPdf";
import Layout from "../components/Layout";

const Analytics = () => {

  const [emails, setEmails] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {

    try {

      const res = await api.get("/emails");

      setEmails(res.data.emails || []);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <div className="analytics-loading">

        Loading Analytics...

      </div>

    );

  }

  const stats = {

    total: emails.length,

    safe: emails.filter(
      (email) => email.aiRisk === "Safe"
    ).length,

    slightlySuspicious: emails.filter(
      (email) => email.aiRisk === "Slightly Suspicious"
    ).length,

    lowRisk: emails.filter(
      (email) => email.aiRisk === "Low Risk"
    ).length,

    moderatelySuspicious: emails.filter(
      (email) => email.aiRisk === "Moderately Suspicious"
    ).length,

    suspicious: emails.filter(
      (email) => email.aiRisk === "Suspicious"
    ).length,

    highRisk: emails.filter(
      (email) => email.aiRisk === "High Risk"
    ).length,

    critical: emails.filter(
      (email) => email.aiRisk === "Critical"
    ).length,

  };

  return (
<Layout>
    <div className="analytics-page">

      <Sidebar />

      <div className="analytics-content">

        <div className="analytics-header">

          <h1>Analytics Dashboard</h1>

          <p>

            AI-powered phishing analytics and security insights.

          </p>

        </div>

        <div className="analytics-actions">

          <button
            className="download-btn"
            onClick={() => exportPdf(emails)}
          >
            Download PDF Report
          </button>

        </div>

        <AnalyticsCards emails={emails} />

        <div className="chart-row">

          <RiskPieChart stats={stats} />

          <RiskBarChart stats={stats} />

        </div>

        <div className="analytics-row">

          <TopIndicators emails={emails} />

          <TopSenders emails={emails} />

        </div>

      </div>

    </div>
</Layout>
  );

};

export default Analytics;