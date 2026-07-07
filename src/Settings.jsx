import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaCog } from "react-icons/fa";
import "./App.css";

function Settings() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", darkMode);
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const handleChangePassword = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) {
      alert("No account found. Please register first.");
      return;
    }

    const newPassword = window.prompt("Enter a new password:");
    if (newPassword === null) {
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ ...savedUser, password: newPassword }));
    alert("Password updated successfully.");
  };

  return (
    <div className="page-shell">
      <div className="page-content">
        <div className="glass-card">
          <div className="page-header">
            <div className="page-icon">
              <FaCog />
            </div>
            <h1 className="page-title">Settings</h1>
            <p className="page-subtitle">
              Configure your learning environment, update notifications, and manage account preferences.
            </p>
          </div>
        </div>

        <div className="settings-grid">
          <div className="setting-card">
            <div className="setting-title">Dark Mode</div>
            <div className="setting-meta">Switch the dashboard theme for low-light comfort.</div>
            <div className="setting-toggle">
              <span className="setting-meta">{darkMode ? "Enabled" : "Disabled"}</span>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={() => setDarkMode((prev) => !prev)}
                />
                <span className="toggle-thumb" />
              </label>
            </div>
          </div>

          <div className="setting-card">
            <div className="setting-title">Notifications</div>
            <div className="setting-meta">Receive updates for new courses and assignment reminders.</div>
            <div className="setting-toggle">
              <span className="setting-meta">{notifications ? "On" : "Off"}</span>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={() => setNotifications((prev) => !prev)}
                />
                <span className="toggle-thumb" />
              </label>
            </div>
          </div>

          <div className="setting-card">
            <div className="setting-title">Change Password</div>
            <div className="setting-meta">Update your account password to keep access secure.</div>
            <div className="setting-actions">
              <button className="action-button" onClick={handleChangePassword}>
                Change Password
              </button>
            </div>
          </div>

          <div className="setting-card">
            <div className="setting-title">Logout</div>
            <div className="setting-meta">Sign out of the LMS session and return to the login screen.</div>
            <div className="setting-actions">
              <button className="action-button" onClick={logout}>
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="button-row">
            <Link className="link-button" to="/dashboard">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
