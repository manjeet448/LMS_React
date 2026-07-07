import "./App.css";
import { Link } from "react-router-dom";
import { FaClipboardList } from "react-icons/fa";

const assignments = [
  {
    title: "React Components",
    subject: "React JS",
    due: "10 July 2026",
    status: "Pending",
  },
  {
    title: "HTML Landing Page",
    subject: "HTML & CSS",
    due: "12 July 2026",
    status: "Completed",
  },
  {
    title: "JavaScript Quiz",
    subject: "JavaScript",
    due: "15 July 2026",
    status: "Pending",
  },
];

function Assignments() {
  return (
    <div className="page-shell">
      <div className="page-content">

        <div className="glass-card">
          <div className="page-header">
            <div className="page-icon">
              <FaClipboardList />
            </div>

            <h1 className="page-title">Assignments</h1>

            <p className="page-subtitle">
              Track and complete your assignments on time.
            </p>
          </div>
        </div>

        <div className="course-grid">
          {assignments.map((item, index) => (
            <div className="course-item" key={index}>
              <div className="course-body">
                <h3 className="course-title">{item.title}</h3>

                <p className="course-meta">
                  Subject: {item.subject}
                </p>

                <p className="course-meta">
                  Due Date: {item.due}
                </p>

                <p className="course-meta">
                  Status: {item.status}
                </p>

                <button className="action-button">
                  View Assignment
                </button>
              </div>
            </div>
          ))}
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

export default Assignments;