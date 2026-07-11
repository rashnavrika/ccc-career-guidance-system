const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// ================= HOME =================

app.get("/", (req, res) => {
  res.send("CCC Career Guidance Backend Running");
});

// ================= CAREER GROUPS =================

app.get("/career-groups", (req, res) => {
  db.query("SELECT * FROM career_groups", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

// ================= COURSES =================

// Get all courses
app.get("/courses", (req, res) => {
  db.query("SELECT * FROM courses", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

// Get courses by group
app.get("/courses/group/:groupId", (req, res) => {
  const groupId = req.params.groupId;

  db.query(
    "SELECT * FROM courses WHERE group_id = ?",
    [groupId],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});

// ================= COURSE DETAILS =================

app.get("/course-details/:courseId", (req, res) => {
  const courseId = req.params.courseId;

  db.query(
    "SELECT * FROM course_details WHERE course_id = ?",
    [courseId],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});

// ================= GOVERNMENT JOBS =================

app.get("/government-jobs/:courseId", (req, res) => {
  const courseId = req.params.courseId;

  db.query(
    "SELECT * FROM government_jobs WHERE course_id = ?",
    [courseId],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});

// ================= PRIVATE JOBS =================

app.get("/private-jobs/:courseId", (req, res) => {
  const courseId = req.params.courseId;

  db.query(
    "SELECT * FROM private_jobs WHERE course_id = ?",
    [courseId],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});

// ================= UNIVERSITIES =================

app.get("/universities/:courseId", (req, res) => {
  const courseId = req.params.courseId;

  db.query(
    "SELECT * FROM universities WHERE course_id = ?",
    [courseId],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});

// ================= SERVER =================

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});