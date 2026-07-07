import { Link } from "react-router-dom";
import {
  FaBookOpen,
  FaUserGraduate,
  FaCertificate,
  FaChalkboardTeacher,
} from "react-icons/fa";
import "./App.css";

function Home() {
  return (
    <div className="page-shell">
      <div className="page-content">

        <div className="glass-card w-450">

          <div className="page-header">
            <div className="page-icon">
              <FaUserGraduate />
            </div>

            <h1>Learning Management System</h1>

            <p>
              Welcome to our Online Learning Platform.
              Learn, Practice and Grow your Skills.
            </p>
          </div>

          <div className="feature-list">

            <div className="feature-item">
              <FaBookOpen className="feature-icon" />
              <span>Interactive Courses</span>
            </div>

            <div className="feature-item">
              <FaChalkboardTeacher className="feature-icon" />
              <span>Expert Instructors</span>
            </div>

            <div className="feature-item">
              <FaCertificate className="feature-icon" />
              <span>Verified Certificates</span>
            </div>

          </div>

          <div className="home-buttons">

            <Link to="/login">
              <button className="btn">Login</button>
            </Link>

            <br />
            <br />

            <Link to="/register">
              <button className="btn">Register</button>
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;