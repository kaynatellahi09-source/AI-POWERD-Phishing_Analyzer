import "./Settings.css";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

import Layout from "../components/Layout";

const Settings = () => {

    const gmail = localStorage.getItem("gmailEmail");

    const [emailLimit, setEmailLimit] = useState("50");

    useEffect(() => {

        const savedLimit = localStorage.getItem("emailLimit");

        if (savedLimit) {

            setEmailLimit(savedLimit);

        }

    }, []);

    const saveSettings = () => {

        localStorage.setItem("emailLimit", emailLimit);

        toast.success("Settings saved successfully.");

    };

    return (
<Layout>
        <div className="settings-page">

            

            <div className="settings-content">

                <div className="settings-header">

                    <h1>Settings</h1>

                    <p>
                        Manage your account and application preferences.
                    </p>

                </div>

                {/* Profile */}

                <div className="settings-card">

                    <h2>Profile</h2>

                    <div className="setting-row">

                        <span>Authentication</span>

                        <strong>JWT Enabled</strong>

                    </div>

                    <div className="setting-row">

                        <span>Application</span>

                        <strong>SafeMail AI</strong>

                    </div>

                </div>

                {/* Gmail */}

                <div className="settings-card">

                    <h2>Connected Gmail</h2>

                    <div className="setting-row">

                        <span>Email</span>

                        <strong>

                            {gmail || "Not Connected"}

                        </strong>

                    </div>

                    <div className="setting-row">

                        <span>Status</span>

                        <strong>

                            {gmail ? "Connected" : "Disconnected"}

                        </strong>

                    </div>

                </div>

                {/* Email Fetch Settings */}

                <div className="settings-card">

                    <h2>Email Fetch Settings</h2>

                    <div className="setting-row">

                        <span>Number of Emails to Analyze</span>

                        <select
                            value={emailLimit}
                            onChange={(e) =>
                                setEmailLimit(e.target.value)
                            }
                        >

                            <option value="10">10</option>

                            <option value="25">25</option>

                            <option value="50">50</option>

                            <option value="100">100</option>

                            <option value="250">250</option>

                            <option value="500">500</option>

                            <option value="all">All</option>

                        </select>

                    </div>

                    <button
                        className="save-btn"
                        onClick={saveSettings}
                    >
                        Save Settings
                    </button>

                </div>

                {/* About */}

                <div className="settings-card">

                    <h2>About SafeMail AI</h2>

                    <p>

                        SafeMail AI is an AI-powered Gmail phishing
                        analyzer that combines rule-based detection
                        with AI analysis to identify phishing emails,
                        classify threats, and provide security
                        recommendations.

                    </p>

                </div>

            </div>

        </div>
</Layout>
    );

};

export default Settings;