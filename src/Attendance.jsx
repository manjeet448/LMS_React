import "./App.css";
import { Link } from "react-router-dom";
import { FaCalendarCheck } from "react-icons/fa";

const attendanceRecords = [
  { date: "May 18, 2026", status: "Present" },
  { date: "May 19, 2026", status: "Present" },
  { date: "May 20, 2026", status: "Absent" },
  { date: "May 21, 2026", status: "Present" },
  { date: "May 22, 2026", status: "Present" },
];

function Attendance() {
  return (
    <div className="page-shell">
      <div className="page-content">
        <div className="glass-card">
          <div className="page-header">
            <div className="page-icon">
  <FaCalendarCheck />
</div>
            <h1 className="page-title">Attendance</h1>
            <p className="page-subtitle">
              View your attendance record, review presence history, and see your overall performance.
            </p>
          </div>
        </div>

        <div className="attendance-panel">
          <div className="attendance-summary">
            <p className="summary-title">Present</p>
            <p className="summary-count">4</p>
            <p className="summary-text">You attended 4 classes this week.</p>
          </div>
          <div className="attendance-summary">
            <p className="summary-title">Absent</p>
            <p className="summary-count">1</p>
            <p className="summary-text">One missed session recorded.</p>
          </div>
          <div className="attendance-summary">
            <p className="summary-title">Attendance Rate</p>
            <p className="summary-count">92%</p>
            <p className="summary-text">Your attendance percentage is strong this semester.</p>
          </div>
        </div>

        <div className="glass-card">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.map((record) => (
                <tr key={record.date}>
                  <td>{record.date}</td>
                  <td>{record.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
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

export default Attendance;
