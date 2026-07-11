import { useEffect, useState } from "react";
import API from "../services/api";

function CourseDetails({ courseId }) {
  const [details, setDetails] = useState([]);

  useEffect(() => {
    if (!courseId) return;

    API.get(`/course-details/${courseId}`)
      .then((res) => setDetails(res.data))
      .catch((err) => console.log(err));
  }, [courseId]);

  if (details.length === 0) {
    return <h3>No Course Details Available</h3>;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      {details.map((course) => (
        <div
          key={course.detail_id}
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "20px",
          }}
        >
          <h2>{course.course_name}</h2>

          <p><b>Duration:</b> {course.duration}</p>

          <p><b>Eligibility:</b> {course.eligibility}</p>

          <p><b>Admission:</b> {course.admission}</p>

          <p><b>Description:</b> {course.description}</p>

          <p><b>Focus Area:</b> {course.focus_area}</p>

          <p><b>Higher Studies:</b> {course.higher_studies}</p>

          <p><b>Career Opportunities:</b> {course.career_opportunities}</p>

        </div>
      ))}
    </div>
  );
}

export default CourseDetails;