import "./App.css";
import { Link } from "react-router-dom";
import { FaCertificate } from "react-icons/fa";

const certificates = [
  { name: "React Proficiency", issued: "Apr 2026" },
  { name: "UI/UX Design", issued: "Mar 2026" },
  { name: "Frontend Mastery", issued: "Jan 2026" },
];

function Certificates() {
  return (
    <div className="page-shell">
      <div className="page-content">
        <div className="glass-card">
          <div className="page-header">
            <div className="page-icon">
  <FaCertificate />
</div>
            <h1 className="page-title">Certificates</h1>
            <p className="page-subtitle">
              Review your achievements, preview your certificates, and download them for your portfolio.
            </p>
          </div>
        </div>

        <div className="certificate-grid">
          {certificates.map((certificate) => (
            <div className="certificate-card" key={certificate.name}>
              <div className="certificate-body">
                <p className="certificate-title">{certificate.name}</p>
                <p className="certificate-meta">Issued: {certificate.issued}</p>
                <p className="certificate-meta">Verified by LMS academy with premium credentials.</p>
                <div className="action-row">
                  <button className="action-button">Preview</button>
                  <button className="action-button">Download</button>
                </div>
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

export default Certificates;
