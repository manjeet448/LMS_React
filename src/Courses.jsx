import "./App.css";
import { Link } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa";

const courseList = [
  {
    title: "Responsive Web Design",
    instructor: "Samantha Lee",
    progress: 85,
    image: "HTML + CSS",
  },
  {
    title: "React Modern Essentials",
    instructor: "Jordan Kim",
    progress: 64,
    image: "React JS",
  },
  {
    title: "Node.js API Development",
    instructor: "Marcus Reed",
    progress: 42,
    image: "Node API",
  },
  {
    title: "Data Structures",
    instructor: "Aisha Patel",
    progress: 73,
    image: "Algorithms",
  },
];

function Courses() {
  return (
    <div className="page-shell">
      <div className="page-content">
        <div className="glass-card">
          <div className="page-header">
            <div className="page-icon">
  <FaBookOpen />
</div>
            <h1 className="page-title">My Courses</h1>
            <p className="page-subtitle">
              Explore your enrolled courses and continue learning from course modules that fit your schedule.
            </p>
          </div>
        </div>

        <div className="course-grid">
          {courseList.map((course) => (
            <div className="course-item" key={course.title}>
              <div className="course-image">{course.image}</div>
              <div className="course-body">
                <div>
                  <p className="course-title">{course.title}</p>
                  <p className="course-meta">Instructor: {course.instructor}</p>
                </div>

                <div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${course.progress}%` }} />
                  </div>
                  <div className="progress-label">
                    <span>{course.progress}% completed</span>
                    <span>On track</span>
                  </div>
                </div>

                <div className="course-action">
                  <button className="action-button">Continue</button>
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

export default Courses;
