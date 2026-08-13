import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../services/api";
import EmailTable from "../components/EmailTable";
import Layout from "../components/Layout";
import LoadingModal from "../components/LoadingModal";

import "./Emails.css";

const Emails = () => {
    const navigate = useNavigate();

    const [emails, setEmails] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [riskFilter, setRiskFilter] = useState("All");
    const [sortOrder, setSortOrder] = useState("Newest");

    const gmailConnected = !!localStorage.getItem("gmailEmail");

    useEffect(() => {
        loadEmails();
    }, []);

    const loadEmails = async () => {
        try {
            const gmailEmail = localStorage.getItem("gmailEmail");

            if (!gmailEmail) {
                setEmails([]);
                return;
            }

            const res = await api.get("/emails");
            setEmails(res.data.emails || []);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load emails.");
        } finally {
            setLoading(false);
        }
    };

    const handleFetch = async () => {
        try {
            setLoading(true);

            const gmailEmail = localStorage.getItem("gmailEmail");
            const gmailPassword = localStorage.getItem("gmailPassword");

            const res = await api.post("/gmail/fetch", {
                email: gmailEmail,
                appPassword: gmailPassword,
                limit: localStorage.getItem("emailLimit") || "50",
            });

            toast.success(`${res.data.count} emails fetched successfully.`);
            await loadEmails();
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to fetch emails."
            );
        } finally {
            setLoading(false);
        }
    };

    const filteredEmails = useMemo(() => {
        let result = [...emails];

        if (search.trim() !== "") {
            result = result.filter(
                (email) =>
                    email.from?.toLowerCase().includes(search.toLowerCase()) ||
                    email.subject?.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (riskFilter !== "All") {
            result = result.filter(
                (email) => email.aiRisk === riskFilter
            );
        }

        result.sort((a, b) => {
            if (sortOrder === "Newest") {
                return new Date(b.date) - new Date(a.date);
            }
            return new Date(a.date) - new Date(b.date);
        });

        return result;
    }, [emails, search, riskFilter, sortOrder]);

    return (
        <>
            <LoadingModal
                visible={loading}
                message="Loading Emails..."
            />

            <Layout>
                <div className="emails-page">
                    <div className="emails-header">
                        <h1>Inbox Analysis</h1>
                        <p>
                            Browse every AI-analyzed email from your Gmail inbox.
                        </p>
                    </div>

                    <div className="toolbar">
                        <input
                            type="text"
                            placeholder="Search sender or subject..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            value={riskFilter}
                            onChange={(e) => setRiskFilter(e.target.value)}
                        >
                            <option>All</option>
                            <option>Safe</option>
                            <option>Slightly Suspicious</option>
                            <option>Low Risk</option>
                            <option>Moderately Suspicious</option>
                            <option>Suspicious</option>
                            <option>High Risk</option>
                            <option>Critical</option>
                        </select>

                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                        >
                            <option>Newest</option>
                            <option>Oldest</option>
                        </select>
                    </div>

                    {filteredEmails.length === 0 ? (
                        <div className="empty-state">
                            <h2>
                                {gmailConnected
                                    ? "📭 No Emails Found"
                                    : "📭 Inbox Empty"}
                            </h2>
                            <p>
                                {gmailConnected
                                    ? "Click the button below to fetch and analyze your latest Gmail emails."
                                    : "Connect your Gmail account to fetch and analyze your emails."
                                }
                            </p>

                            {gmailConnected ? (
                                <button
                                    className="fetch-btn"
                                    onClick={handleFetch}
                                    disabled={loading}
                                >
                                    {loading
                                        ? "Fetching..."
                                        : "🔄 Fetch Emails"}
                                </button>
                            ) : (
                                <button
                                    className="connect-btn"
                                    onClick={() => navigate("/connect-gmail")}
                                >
                                    Connect Gmail
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="table-wrapper">
                            <EmailTable emails={filteredEmails} />
                        </div>
                    )}
                </div>
            </Layout>
        </>
    );
};

export default Emails;