import "./App.css";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Student Learner",
    email: "student@example.com",
  };

  return (
    <div className="page-shell">
      <div className="page-content">

        <div className="glass-card">
          <div className="page-header">
            <div className="page-icon">
              <FaUserCircle />
            </div>

            <h1 className="page-title">My Profile</h1>

            <p className="page-subtitle">
              View your account information and learning profile.
            </p>
          </div>
        </div>

        <div className="profile-card">

          <div className="profile-avatar">
            <FaUserCircle />
          </div>

          <div className="profile-info">
            <h2>{user.name}</h2>
            <p>{user.email}</p>

            <p>
              <strong>Course:</strong> React Development
            </p>

            <p>
              <strong>Role:</strong> Student
            </p>

            <p>
              <strong>Status:</strong> Active
            </p>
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

export default Profile;