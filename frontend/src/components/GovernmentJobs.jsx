import { useEffect, useState } from "react";
import API from "../services/api";

function GovernmentJobs({ courseId }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    if (!courseId) return;

    API.get(`/government-jobs/${courseId}`)
      .then((res) => setJobs(res.data))
      .catch((err) => console.log(err));
  }, [courseId]);

  if (jobs.length === 0) {
    return <h3>No Government Jobs Available</h3>;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      {jobs.map((job) => (
        <div
          key={job.job_id}
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "20px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <h2>{job.job_name}</h2>

          <p><b>Ministry:</b> {job.ministry}</p>

          <p><b>Department:</b> {job.department}</p>

          <p><b>Eligibility:</b> {job.eligibility}</p>

          <p><b>Recruitment Exam:</b> {job.recruitment_exam}</p>

          <p>
            <b>Starting Salary:</b>{" "}
            {job.starting_salary?.replace("â‚¹", "₹")}
          </p>

          <p>
            <b>Description:</b>{" "}
            {job.description || "Not Available"}
          </p>

        </div>
      ))}
    </div>
  );
}

export default GovernmentJobs;