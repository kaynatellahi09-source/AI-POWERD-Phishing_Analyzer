import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ConnectGmail from "./pages/ConnectGmail";
import Dashboard from "./pages/Dashboard";
import Emails from "./pages/Emails";
import EmailDetails from "./pages/EmailDetails";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Redirect */}

        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        {/* Authentication */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* Gmail */}

        <Route
          path="/connect-gmail"
          element={<ConnectGmail />}
        />

        {/* Dashboard */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Inbox */}

        <Route
          path="/emails"
          element={<Emails />}
        />

        <Route
          path="/emails/:id"
          element={<EmailDetails />}
        />

        {/* Analytics */}

        <Route
          path="/analytics"
          element={<Analytics />}
        />

        {/* Settings */}

        <Route
          path="/settings"
          element={<Settings />}
        />

        {/* 404 Page */}

        <Route
          path="*"
          element={<Navigate to="/dashboard" />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;