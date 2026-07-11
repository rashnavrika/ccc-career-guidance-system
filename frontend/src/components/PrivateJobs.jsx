import { useEffect, useState } from "react";
import API from "../services/api";

function PrivateJobs({ courseId }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    if (!courseId) return;

    API.get(`/private-jobs/${courseId}`)
      .then((res) => {
        setJobs(res.data);
      })
      .catch((err) => console.log(err));
  }, [courseId]);

  // Fix corrupted salary symbols
const formatSalary = (salary) => {
  if (!salary) return "Not Available";

  return salary
    // Fix rupee symbol
    .replace(/â‚¹/g, "₹")

    // Fix dash between salary ranges
    .replace(/â€“/g, "–")

    // Remove any remaining bad characters
    .replace(/Â/g, "");
};

  if (jobs.length === 0) {
    return <h3>No Private Jobs Available</h3>;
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

          <p>
            <b>Industry:</b> {job.industry || "Not Available"}
          </p>

          <p>
            <b>Top Companies:</b> {job.top_companies || "Not Available"}
          </p>

          <p>
            <b>Required Skills:</b> {job.required_skills || "Not Available"}
          </p>

          <p>
            <b>Experience Level:</b> {job.experience_level || "Not Available"}
          </p>

          <p>
            <b>Average Salary:</b> {formatSalary(job.average_salary)}
          </p>

          <p>
            <b>Work Mode:</b> {job.work_mode || "Not Available"}
          </p>

          <p>
            <b>Career Growth:</b> {job.career_growth || "Not Available"}
          </p>

          <p>
            <b>Description:</b> {job.description || "Not Available"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default PrivateJobs;