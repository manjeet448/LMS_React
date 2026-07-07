import "./App.css";
import { Link, useNavigate } from "react-router-dom";

import {
  FaBookOpen,
  FaClipboardList,
  FaUserGraduate,
  FaCertificate,
  FaUserCircle,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="page-shell">
      <div className="page-content">
        <div className="glass-card">
          <div className="page-header">
            <div className="page-icon">
              <FaUserGraduate />
            </div>

            <h1 className="page-title">Student Dashboard</h1>

            <p className="page-subtitle">
              Monitor your learning progress, course activity, and productivity
              from a clean, modern control panel.
            </p>
          </div>

          <div className="page-nav">
            <Link to="/courses">Courses</Link>
            <Link to="/assignments">Assignments</Link>
            <Link to="/attendance">Attendance</Link>
            <Link to="/certificates">Certificates</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/settings">Settings</Link>
          </div>
        </div>

        <div className="cards-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <FaBookOpen />
            </div>
            <div>
              <p className="stat-title">Total Courses</p>
              <p className="stat-count">6</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <FaClipboardList />
            </div>
            <div>
              <p className="stat-title">Assignments</p>
              <p className="stat-count">14</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <FaUserGraduate />
            </div>
            <div>
              <p className="stat-title">Attendance</p>
              <p className="stat-count">92%</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <FaCertificate />
            </div>
            <div>
              <p className="stat-title">Certificates</p>
              <p className="stat-count">3</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <FaUserCircle />
            </div>
            <div>
              <p className="stat-title">Profile</p>
              <p className="stat-count">Complete</p>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="page-header">
            <h2 className="page-title">Recent Activity</h2>
          </div>

          <div className="assignment-body">
            <p className="assignment-meta">
              ✅ Completed React project launch
            </p>

            <p className="assignment-meta">
              📚 Attended live session for JavaScript
            </p>

            <p className="assignment-meta">
              🏆 Downloaded UX Design Certificate
            </p>
          </div>

          <div className="button-row">
            <Link className="link-button" to="/courses">
              Browse Courses
            </Link>

            <button className="action-button" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;