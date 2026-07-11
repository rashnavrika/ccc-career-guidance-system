import { useEffect, useState } from "react";
import API from "../services/api";
import "./Dashboard.css";

import CourseDetails from "../components/CourseDetails";
import GovernmentJobs from "../components/GovernmentJobs";
import PrivateJobs from "../components/PrivateJobs";
import Universities from "../components/Universities";

import {
  FaGraduationCap,
  FaBook,
  FaUniversity,
  FaSearch,
  FaSignOutAlt,
} from "react-icons/fa";

function Dashboard() {
  const username = localStorage.getItem("username");

  const [groups, setGroups] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeTab, setActiveTab] = useState("details");
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get("/career-groups")
      .then((res) => setGroups(res.data))
      .catch((err) => console.error(err));
  }, []);

  const loadCourses = (groupId) => {
    API.get(`/courses/group/${groupId}`)
      .then((res) => {
        setCourses(res.data);
        setSelectedCourse(null);
        setActiveTab("details");
      })
      .catch((err) => console.error(err));
  };

  const logout = () => {
    localStorage.removeItem("username");
    window.location.href = "/";
  };

  const filteredCourses = courses.filter((course) =>
    course.course_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      {/* HEADER */}
      <div className="header">
        <div>
          <h2>
            <FaGraduationCap /> Career Guidance System
          </h2>
          <p>Welcome, {username}</p>
        </div>
        <button className="btn btn-light" onClick={logout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* BODY */}
      <div className="main">
        {/* LEFT PANEL */}
        <div className="left-panel">
          <h4 className="text-primary mb-3">Career Groups</h4>
          
          {groups.map((group) => (
            <div
              key={group.group_id}
              className="group-card"
              onClick={() => loadCourses(group.group_id)}
            >
              <h4>
                {group.group_name === "HEC" ? "📚 HEC" : "🩺 BIPC"}
              </h4>
              <small>
                {group.group_name === "HEC"
                  ? "Humanities & Commerce"
                  : "Biology & Medical"}
              </small>
            </div>
          ))}

          {courses.length > 0 && (
            <>
              <hr />
              <h4>
                <FaSearch /> Search
              </h4>
              <input
                className="form-control mb-3"
                placeholder="Search Course"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <h4 className="text-primary">Courses</h4>
              {filteredCourses.map((course) => (
                <div
                  key={course.course_id}
                  className="course-card"
                  onClick={() => {
                    setSelectedCourse(course);
                    setActiveTab("details");
                  }}
                >
                  <FaBook color="#2563eb" />
                  <span style={{ marginLeft: "10px" }}>
                    {course.course_name}
                  </span>
                </div>
              ))}
            </>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          {selectedCourse ? (
            <>
              <div className="content-card">
                <h2 className="text-primary">{selectedCourse.course_name}</h2>
                <p className="text-muted">
                  Select the information you want to explore.
                </p>

                <div className="tab-buttons">
                  <button
                    className={`btn ${
                      activeTab === "details"
                        ? "btn-primary"
                        : "btn-outline-primary"
                    }`}
                    onClick={() => setActiveTab("details")}
                  >
                    📘 Course Details
                  </button>

                  <button
                    className={`btn ${
                      activeTab === "government"
                        ? "btn-success"
                        : "btn-outline-success"
                    }`}
                    onClick={() => setActiveTab("government")}
                  >
                    🏛 Government Jobs
                  </button>

                  <button
                    className={`btn ${
                      activeTab === "private"
                        ? "btn-warning"
                        : "btn-outline-warning"
                    }`}
                    onClick={() => setActiveTab("private")}
                  >
                    💼 Private Jobs
                  </button>

                  <button
                    className={`btn ${
                      activeTab === "universities"
                        ? "btn-info"
                        : "btn-outline-info"
                    }`}
                    onClick={() => setActiveTab("universities")}
                  >
                    <FaUniversity /> Universities
                  </button>
                </div>

                <hr />

                {activeTab === "details" && (
                  <CourseDetails courseId={selectedCourse.course_id} />
                )}

                {activeTab === "government" && (
                  <GovernmentJobs courseId={selectedCourse.course_id} />
                )}

                {activeTab === "private" && (
                  <PrivateJobs courseId={selectedCourse.course_id} />
                )}

                {activeTab === "universities" && (
                  <Universities courseId={selectedCourse.course_id} />
                )}
              </div>
            </>
          ) : (
            <div className="content-card text-center">
              <h2>🎓 Career Guidance Portal</h2>
              <br />
              <h4>Select a Career Group</h4>
              <p>
                Choose <strong>HEC</strong> or <strong>BIPC</strong> from the left panel.
              </p>
              <br />
              <h4>Select a Course</h4>
              <p>
                After selecting a career group, choose any course to view:
              </p>
              <ul style={{ listStyle: "none", padding: 0, fontSize: "18px" }}>
                <li>📘 Course Details</li>
                <li>🏛 Government Jobs</li>
                <li>💼 Private Jobs</li>
                <li>🎓 Universities</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;