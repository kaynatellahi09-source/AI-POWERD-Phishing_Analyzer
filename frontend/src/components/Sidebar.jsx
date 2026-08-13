import {
  FaHome,
  FaEnvelope,
  FaPlug,
  FaChartPie,
  FaCog,
  FaSignOutAlt,
  FaShieldAlt,
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove stored data
    localStorage.removeItem("token");
    localStorage.removeItem("gmailEmail");
    localStorage.removeItem("gmailPassword");

    // Success notification
    toast.success("Logged out successfully.");

    // Redirect to login
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="logo">
        <FaShieldAlt className="logo-icon" />
        <h1>SecureInbox AI</h1>
      </div>

      {/* Navigation */}
      <nav>
        <NavLink to="/dashboard">
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/emails">
          <FaEnvelope />
          <span>Inbox</span>
        </NavLink>

        <NavLink to="/connect-gmail">
          <FaPlug />
          <span>Connect Gmail</span>
        </NavLink>

        <NavLink to="/analytics">
          <FaChartPie />
          <span>Analytics</span>
        </NavLink>

        <NavLink to="/settings">
          <FaCog />
          <span>Settings</span>
        </NavLink>
      </nav>

      {/* Logout */}
      <button
        className="logout"
        onClick={handleLogout}
      >
        <FaSignOutAlt />
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;