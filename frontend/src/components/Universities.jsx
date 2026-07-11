import { useEffect, useState } from "react";
import API from "../services/api";

function Universities({ courseId }) {
  const [universities, setUniversities] = useState([]);

  useEffect(() => {
    if (!courseId) return;

    API.get(`/universities/${courseId}`)
      .then((res) => setUniversities(res.data))
      .catch((err) => console.log(err));
  }, [courseId]);

  if (universities.length === 0) {
    return <h3>No Universities Available</h3>;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      {universities.map((uni) => (
        <div
          key={uni.university_id}
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "20px",
          }}
        >
          <h2>{uni.university_name}</h2>

          <p><b>University Type:</b> {uni.university_type}</p>

          <p><b>State:</b> {uni.state}</p>

          <p><b>Admission Mode:</b> {uni.admission_mode}</p>

          <p><b>Entrance Exam:</b> {uni.entrance_exam}</p>

          <p><b>Eligibility:</b> {uni.eligibility}</p>

          <p><b>Duration:</b> {uni.duration}</p>

        </div>
      ))}
    </div>
  );
}

export default Universities;