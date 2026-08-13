import "./Dashboard.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import Layout from "../components/Layout";
import DashboardStats from "../components/DashboardStats";
import RecentEmails from "../components/RecentEmails";
import RiskPieChart from "../components/RiskPieChart";
import api from "../services/api";
import LoadingOverlay from "../components/LoadingOverlay";

const Dashboard = () => {
  const [emails, setEmails] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    safe: 0,
    slightlySuspicious: 0,
    lowRisk: 0,
    moderatelySuspicious: 0,
    suspicious: 0,
    highRisk: 0,
    critical: 0,
  });

  const [overlayVisible, setOverlayVisible] = useState(false);
  const [overlayTitle, setOverlayTitle] = useState("");
  const [overlayMessage, setOverlayMessage] = useState("");
  const [progress, setProgress] = useState(0);

  const gmailEmail = localStorage.getItem("gmailEmail");
  const gmailConnected = !!gmailEmail;

  useEffect(() => {
    if (gmailConnected) {
      loadDashboard();
    }
  }, []);

  const resetDashboard = () => {
    setEmails([]);
    setStats({
      total: 0,
      safe: 0,
      slightlySuspicious: 0,
      lowRisk: 0,
      moderatelySuspicious: 0,
      suspicious: 0,
      highRisk: 0,
      critical: 0,
    });
  };

  const loadDashboard = async () => {
    try {
      const res = await api.get("/emails");
      const emails = res.data.emails || [];
      setEmails(emails);

      setStats({
        total: emails.length,
        safe: emails.filter(
          email => email.aiRisk === "Safe"
        ).length,
        slightlySuspicious: emails.filter(
          email => email.aiRisk === "Slightly Suspicious"
        ).length,
        lowRisk: emails.filter(
          email => email.aiRisk === "Low Risk"
        ).length,
        moderatelySuspicious: emails.filter(
          email => email.aiRisk === "Moderately Suspicious"
        ).length,
        suspicious: emails.filter(
          email => email.aiRisk === "Suspicious"
        ).length,
        highRisk: emails.filter(
          email => email.aiRisk === "High Risk"
        ).length,
        critical: emails.filter(
          email => email.aiRisk === "Critical"
        ).length,
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to load dashboard.");
      resetDashboard();
    }
  };

  const refreshInbox = async () => {
    try {
      const email = localStorage.getItem("gmailEmail");
      const appPassword = localStorage.getItem("gmailPassword");

      if (!email || !appPassword) {
        toast.warning("Please connect Gmail first.");
        return;
      }

      // Show Loading Overlay
      setProgress(0);
      setOverlayVisible(true);
      setOverlayTitle("Refreshing Inbox");
      setOverlayMessage("Connecting to Gmail...");
      setProgress(10);

      await new Promise(resolve => setTimeout(resolve, 700));

      // Fetching
      setOverlayTitle("Fetching Emails");
      setOverlayMessage("Downloading emails from Gmail...");
      setProgress(30);

      await new Promise(resolve => setTimeout(resolve, 700));

      // AI Analysis
      setOverlayTitle("Analyzing Emails");
      setOverlayMessage(
        "Our AI is checking every email for phishing threats..."
      );

      let fakeProgress = 35;
      const timer = setInterval(() => {
        fakeProgress++;
        if (fakeProgress <= 90) {
          setProgress(fakeProgress);
        }
      }, 300);

      const res = await api.post("/gmail/fetch", {
        email,
        appPassword,
        limit: localStorage.getItem("emailLimit") || "50",
      });

      clearInterval(timer);

      // Complete
      setProgress(100);
      setOverlayTitle("Completed");
      setOverlayMessage(
        `${res.data.count} emails analyzed successfully.`
      );

      await new Promise(resolve => setTimeout(resolve, 1200));

      // Refresh Dashboard Data
      await loadDashboard();

      // Hide Overlay
      setOverlayVisible(false);
      toast.success(
        `${res.data.count} emails analyzed successfully.`
      );
    } catch (error) {
      console.error(error);
      setProgress(0);
      setOverlayVisible(false);
      toast.error("Failed to refresh inbox.");
    }
  };

  return (
    <Layout>
      <LoadingOverlay
        visible={overlayVisible}
        title={overlayTitle}
        message={overlayMessage}
        progress={progress}
      />

      <div className="dashboard-content">
        <div className="hero">
          <h1>Welcome Back</h1>
          <p>
            AI Powered Gmail Phishing Analyzer Dashboard
          </p>
        </div>

        {gmailConnected ? (
          <>
            <DashboardStats stats={stats} />

            <div className="dashboard-grid">
              <RiskPieChart stats={stats} />
              <RecentEmails emails={emails} />
            </div>

            <div className="gmail-box">
              <h2>Gmail Status</h2>
              <p>
                Connected as <strong>{gmailEmail}</strong>
              </p>

              <div className="gmail-buttons">
                <button
                  className="refresh-btn"
                  onClick={refreshInbox}
                  disabled={overlayVisible}
                >
                  {overlayVisible ? "Refreshing..." : "Refresh Inbox"}
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="welcome-card">
            <h2>Welcome to SecureInbox AI</h2>
            <p>
              Your Gmail account is not connected.
              <br /><br />
              Connect your Gmail account to start AI-powered
              phishing detection and email analysis.
            </p>

            <Link to="/connect-gmail">
              <button className="connect-btn">
                Connect Gmail
              </button>
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;