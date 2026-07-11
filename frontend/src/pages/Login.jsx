import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabase/supabase";
import Swal from "sweetalert2";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    if (!email || !password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Details",
        text: "Please enter Email and Password.",
      });
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.message,
      });
      return;
    }

    // Safely store user metadata using optional chaining
    localStorage.setItem(
      "username",
      data?.user?.user_metadata?.full_name || "User"
    );

    localStorage.setItem(
      "userEmail",
      data?.user?.email || ""
    );

    Swal.fire({
      icon: "success",
      title: "Welcome to CCC",
      html: `
      <div style="text-align:left;line-height:1.7;font-size:15px">
        <b>Choose Your Career & Create Change (CCC)</b>
        <br><br>
        CCC is a career guidance platform that helps
        students explore educational groups, courses,
        universities, government jobs and private
        career opportunities after the 10th standard.
        <br><br>
        It also supports schools in conducting
        career guidance sessions and encourages
        students to make informed career decisions
        based on their interests and future goals.
      </div>
      `,
      confirmButtonText: "Continue",
      confirmButtonColor: "#2563eb",
    }).then(() => {
      navigate("/dashboard");
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #2563eb, #3b82f6, #60a5fa)",
      }}
    >
      <div
        className="card shadow-lg"
        style={{
          width: "450px",
          borderRadius: "15px",
          padding: "30px",
        }}
      >
        <h2
          className="text-center"
          style={{
            color: "#2563eb",
            fontWeight: "bold",
          }}
        >
          Career Guidance System
        </h2>

        <h4
          className="text-center"
          style={{
            color: "#1e40af",
            fontWeight: "600",
          }}
        >
          Choose Your Career & Create Change (CCC)
        </h4>

        <p
          className="text-center text-muted"
          style={{
            marginBottom: "30px",
          }}
        >
          Empowering students to make informed career decisions.
        </p>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-4"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn btn-primary w-100"
          style={{
            fontWeight: "bold",
            fontSize: "18px",
            padding: "10px",
          }}
          onClick={login}
        >
          Login
        </button>

        <div className="text-center" style={{ marginTop: "20px" }}>
          <span>Don't have an account? </span>
          <Link
            to="/signup"
            style={{
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Sign Up
          </Link>
        </div>

        <hr />

        <div
          style={{
            textAlign: "center",
            fontSize: "14px",
            color: "gray",
          }}
        >
          <strong>CCC</strong> helps students discover the right educational groups, 
          courses, universities, government jobs, and private career opportunities 
          after the 10th standard—all in one place.
        </div>
      </div>
    </div>
  );
}

export default Login;