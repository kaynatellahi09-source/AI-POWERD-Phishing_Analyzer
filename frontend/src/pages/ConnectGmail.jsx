import "./ConnectGmail.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";
import { IoCheckmark } from "react-icons/io5";

import api from "../services/api";
import LoadingOverlay from "../components/LoadingOverlay";
import Layout from "../components/Layout";

const ConnectGmail = () => {
    const navigate = useNavigate();

    // --------------------------
    // Gmail Credentials
    // --------------------------
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // --------------------------
    // Page State
    // --------------------------
    const [loading, setLoading] = useState(false);
    const [connected, setConnected] = useState(false);

    // --------------------------
    // Loading Overlay
    // --------------------------
    const [overlayVisible, setOverlayVisible] = useState(false);
    const [overlayTitle, setOverlayTitle] = useState("");
    const [overlayMessage, setOverlayMessage] = useState("");
    const [progress, setProgress] = useState(0);

    // --------------------------
    // Check saved Gmail
    // --------------------------
    useEffect(() => {
        const savedEmail = localStorage.getItem("gmailEmail");
        const savedPassword = localStorage.getItem("gmailPassword");

        if (savedEmail && savedPassword) {
            setEmail(savedEmail);
            setPassword(savedPassword);
            setConnected(true);
        }
    }, []);

    // --------------------------
    // Disconnect Gmail
    // --------------------------
    const disconnectGmail = async () => {
        try {
            await api.delete("/gmail/disconnect");

            localStorage.removeItem("gmailEmail");
            localStorage.removeItem("gmailPassword");

            setEmail("");
            setPassword("");
            setConnected(false);

            toast.success("Gmail disconnected successfully.");
            navigate("/connect-gmail");
        } catch (error) {
            toast.error("Failed to disconnect Gmail.");
        }
    };

    // --------------------------
    // Connect Gmail
    // --------------------------
    const handleConnect = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setOverlayVisible(true);
            setOverlayTitle("Connecting to Gmail");
            setOverlayMessage(
                "Please wait while we securely connect your Gmail account..."
            );
            setProgress(10);

            await new Promise(resolve => setTimeout(resolve, 700));

            const connectRes = await api.post("/gmail/connect", {
                email,
                appPassword: password,
            });

            localStorage.setItem("gmailEmail", email);
            localStorage.setItem("gmailPassword", password);

            setProgress(40);
            setOverlayTitle("Connected");
            setOverlayMessage(
                "Gmail account connected successfully."
            );

            await new Promise(resolve => setTimeout(resolve, 900));

            setOverlayVisible(false);
            setConnected(true);
            toast.success(connectRes.data.message);
        } catch (err) {
            setOverlayVisible(false);
            toast.error(
                err.response?.data?.message ||
                "Failed to connect Gmail."
            );
        } finally {
            setLoading(false);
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

            <div className="connect-page">
                <div className="connect-card">
                    <h1>Connect Gmail</h1>
                    <p>
                        Securely connect your Gmail account and analyze
                        your inbox using AI-powered phishing detection.
                    </p>

                    {!connected ? (
                        <form onSubmit={handleConnect}>
                            <div className="input-group">
                                <label>
                                    Gmail Address
                                </label>
                                <input
                                    type="email"
                                    placeholder="example@gmail.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label>
                                    Google App Password
                                </label>
                                <input
                                    type="password"
                                    placeholder="16-character App Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            <button
                                className="connect-btn"
                                disabled={loading}
                            >
                                {
                                    loading
                                        ? "Connecting..."
                                        : "Connect Gmail"
                                }
                            </button>
                        </form>
                    ) : (
                        <div className="connected-box">
                            <div className="success-icon">
                                <IoCheckmark />
                            </div>

                            <h2>
                                Gmail Connected
                            </h2>

                            <p>
                                Your Gmail account has been connected successfully.
                                You can now access your inbox and analyze your emails.
                            </p>

                            <div className="account-box">
                                <strong>Email</strong>
                                <span>
                                    {email}
                                </span>
                            </div>

                            <div className="connected-info">
                                <p className="next-step">
                                    Your Gmail account is ready.
                                    <br />
                                    Go to <strong>Inbox</strong> to fetch your latest emails
                                    and start AI phishing analysis.
                                </p>
                            </div>

                            <div className="button-group">
                                <button
                                    className="fetch-btn"
                                    onClick={() => navigate("/emails")}
                                >
                                    Go to Inbox
                                </button>

                                <button
                                    className="disconnect-btn"
                                    onClick={disconnectGmail}
                                    disabled={loading}
                                >
                                    Disconnect Gmail
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default ConnectGmail;