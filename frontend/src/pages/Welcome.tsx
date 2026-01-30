import { useState } from "react";
import "../styles/layout.css";
import "../styles/button.css";
import "../styles/welcome.css";

const Welcome = () => {
  const [selectedRole, setSelectedRole] =
    useState<"student" | "teacher" | null>(null);

  const continueHandler = () => {
    if (!selectedRole) return;
    sessionStorage.setItem("role", selectedRole);
    window.location.href =
      selectedRole === "teacher" ? "/teacher" : "/student";
  };

  return (
    <div className="page-center">
      <div className="welcome-card">
        <span className="badge">Live Poll</span>

        <h2>Welcome to the Live Polling System</h2>
        <p className="subtitle">
          Please select the role that best describes you
        </p>

        <div className="role-container">
          <div
            className={`role-card ${
              selectedRole === "student" ? "selected" : ""
            }`}
            onClick={() => setSelectedRole("student")}
          >
            <h4>I’m a Student</h4>
            <p>Submit answers and view live results</p>
          </div>

          <div
            className={`role-card ${
              selectedRole === "teacher" ? "selected" : ""
            }`}
            onClick={() => setSelectedRole("teacher")}
          >
            <h4>I’m a Teacher</h4>
            <p>Create polls and monitor live responses</p>
          </div>
        </div>

        <button
          className="btn-primary continue-btn"
          disabled={!selectedRole}
          onClick={continueHandler}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default Welcome;
