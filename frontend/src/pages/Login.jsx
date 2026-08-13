import "./Login.css";
import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaShieldAlt, FaTimes, FaPlay, FaArrowRight, FaEnvelope, FaLock, FaLink, FaSearch, FaCheckCircle, FaNetworkWired, FaUserShield, FaHeadset, FaGlobe, FaShieldVirus } from "react-icons/fa";
import { toast } from "react-toastify";

import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "email") {
      value = value.toLowerCase().trim();
    }
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim()) {
      toast.error("Please enter your email.");
      return;
    }

    if (!form.password) {
      toast.error("Please enter your password.");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/auth/login", {
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      login(res.data.token);
      toast.success("Login successful.");
      navigate("/dashboard");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="landing-page">
      <div className="bg-image-wrapper">
        <div className="bg-cyber-img"></div>
        <div className="bg-overlay-gradient"></div>
      </div>

      <header className="landing-navbar">
        <div className="nav-container">
          <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="brand-icon-box">
              <FaShieldAlt />
            </div>
            <span className="brand-title">Secureinbox <span className="brand-ai">AI</span></span>
          </div>

          <nav className="nav-links">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</button>
            <button onClick={() => scrollToSection("how-it-works")}>How It Works</button>
            <button onClick={() => scrollToSection("statistics-section")}>Statistics</button>
          </nav>

          <div className="nav-right">
            <span className="account-prompt">Don't have an account?</span>
            <Link to="/signup" className="signup-pill-btn">
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main id="home" className="hero-section-roof" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 40px 40px 40px" }}>
        <div className="hero-content-roof" style={{ maxWidth: "780px" }}>
          <h1 style={{ fontSize: "54px", lineHeight: "1.1", marginBottom: "18px" }}>
            Smart AI-Powerd<br />
            <span className="highlight-orange">Phishing Analyzer</span>
          </h1>
          <p className="hero-desc-roof" style={{ fontSize: "18px", lineHeight: "1.55", marginBottom: "28px" }}>
            Advanced machine learning models that protect your inbox from sophisticated email threats in real-time. Secure your communications with automated threat analysis.
          </p>

          <div className="hero-cta-group">
            <button className="cta-primary-orange" onClick={() => setIsModalOpen(true)} style={{ padding: "14px 30px", fontSize: "16px" }}>
              Get Started <FaArrowRight />
            </button>
            <button className="cta-dark-secondary" onClick={() => scrollToSection("how-it-works")} style={{ padding: "14px 30px", fontSize: "16px" }}>
              <FaPlay className="play-icon" /> How it Works
            </button>
          </div>
        </div>
      </main>

      {/* How It Works Section */}
      <section id="how-it-works" className="content-section" style={{ position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: "url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1500&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.04,
          zIndex: 0
        }}></div>

        <div className="section-container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-header-center">
            <span className="section-tag">WORKFLOW & METHOD</span>
            <h2>How PhishGuard AI Works</h2>
            <p>Simple and secure steps to keep your inbox completely safe</p>
          </div>

          <div className="cards-grid">
            <div className="feature-card" style={{ borderTop: "4px solid #ff7b00", background: "rgba(13, 19, 33, 0.92)", borderRadius: "16px", position: "relative" }}>
              <div className="card-icon-box" style={{ background: "rgba(255, 123, 0, 0.15)", color: "#ff7b00" }}>
                <FaLink />
              </div>
              <span style={{ position: "absolute", top: "25px", right: "25px", fontSize: "22px", fontWeight: "800", color: "rgba(255, 123, 0, 0.25)" }}>01</span>
              <h3>Gmail Connected</h3>
              <p>Securely connect your Gmail account through encrypted API channels without sharing your master password.</p>
            </div>

            <div className="feature-card" style={{ borderTop: "4px solid #ff7b00", background: "rgba(13, 19, 33, 0.92)", borderRadius: "16px", position: "relative" }}>
              <div className="card-icon-box" style={{ background: "rgba(255, 123, 0, 0.15)", color: "#ff7b00" }}>
                <FaSearch />
              </div>
              <span style={{ position: "absolute", top: "25px", right: "25px", fontSize: "22px", fontWeight: "800", color: "rgba(255, 123, 0, 0.25)" }}>02</span>
              <h3>AI Threat Analysis</h3>
              <p>Incoming emails and links are deeply analyzed through smart algorithms to detect hidden spoofing and malicious tracks.</p>
            </div>

            <div className="feature-card" style={{ borderTop: "4px solid #ff7b00", background: "rgba(13, 19, 33, 0.92)", borderRadius: "16px", position: "relative" }}>
              <div className="card-icon-box" style={{ background: "rgba(255, 123, 0, 0.15)", color: "#ff7b00" }}>
                <FaCheckCircle />
              </div>
              <span style={{ position: "absolute", top: "25px", right: "25px", fontSize: "22px", fontWeight: "800", color: "rgba(255, 123, 0, 0.25)" }}>03</span>
              <h3>Protected Inbox</h3>
              <p>Threats are instantly blocked or flagged with precision scores, keeping your daily workflow completely secure.</p>
            </div>
          </div>
        </div>
      </section>


      {/* Footer with Orange Contact Box */}
      <footer className="landing-footer" style={{ background: "linear-gradient(180deg, #05070b 0%, #020305 100%)", borderTop: "1px solid rgba(255, 123, 0, 0.2)", padding: "80px 40px 30px 40px" }}>
        <div className="section-container" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1.2fr", gap: "40px", marginBottom: "50px" }}>
          <div>
            <div className="nav-brand mb-3" style={{ cursor: 'pointer', marginBottom: "15px" }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="brand-icon-box"><FaShieldAlt /></div>
              <span className="brand-title" style={{ fontSize: "20px" }}>PhishGuard AI</span>
            </div>
            <p className="footer-desc" style={{ color: "#94a3b8", lineHeight: "1.6", fontSize: "14px", maxWidth: "340px" }}>
              Next-generation automated cybersecurity intelligence protecting your communications from sophisticated phishing attacks in real-time.
            </p>
          </div>

          <div className="footer-links">
            <h4 style={{ color: "#ffffff", fontSize: "16px", fontWeight: "700", marginBottom: "20px", borderLeft: "3px solid #ff7b00", paddingLeft: "10px" }}>Quick Navigation</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", transition: "0.2s" }}>Home Overview</button></li>
              <li><button onClick={() => scrollToSection("how-it-works")} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", transition: "0.2s" }}>How It Works</button></li>
              <li><button onClick={() => scrollToSection("statistics-section")} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", transition: "0.2s" }}>Platform Statistics</button></li>
              <li><Link to="/signup" style={{ color: "#ff7b00", textDecoration: "none", fontWeight: "600" }}>Create Account</Link></li>
            </ul>
          </div>

          {/* Contact Box with Orange Background */}
          <div className="footer-links" style={{ background: "#ff7b00", padding: "24px", borderRadius: "14px", color: "#05070b", boxShadow: "0 8px 25px rgba(255, 123, 0, 0.25)" }}>
            <h4 style={{ color: "#05070b", fontSize: "16px", fontWeight: "800", marginBottom: "16px", borderLeft: "3px solid #05070b", paddingLeft: "10px" }}>Support & Contact</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px", fontWeight: "600" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}><FaEnvelope style={{ color: "#05070b" }} /> support@phishguard.ai</li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}><FaHeadset style={{ color: "#05070b" }} /> 24/7 Threat Assistance</li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}><FaGlobe style={{ color: "#05070b" }} /> www.phishguard.ai</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom" style={{ borderTop: "1px solid rgba(255, 255, 255, 0.06)", paddingTop: "25px", textAlign: "center" }}>
          <p>© 2026 PhishGuard AI. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Login Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="login-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>
              <FaTimes />
            </button>
            
            <h1>Welcome Back</h1>
            <p className="modal-subtitle">AI Powered Gmail Phishing Analyzer</p>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <FaEnvelope />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <FaLock />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" disabled={loading} className="modal-submit-btn">
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="modal-footer-text">
              Don't have an account?{" "}
              <Link to="/signup" className="modal-signup-link">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;