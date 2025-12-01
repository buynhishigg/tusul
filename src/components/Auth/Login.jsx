import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import Illustration from "../assets/student.png";

const Login = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter username and password!");
      return;
    }

    // ROLE шалгах (email эсвэл username-д үндэслэнэ)
    if (username.includes("teacher")) {
      navigate("/teacher-dashboard");
    } else if (username.includes("student")) {
      navigate("/student-dashboard");
    } else {
      alert("Role not found. Username must contain 'teacher' or 'student'.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* LEFT */}
        <div className="login-left">
          <div className="login-avatar">
            <div className="login-avatar-inner" />
          </div>

          <h1 className="login-title">WELCOME</h1>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="login-field">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="login-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="login-forgot">
              <span />
              <button type="button">Forgot Password?</button>
            </div>

            <button type="submit" className="login-button">
              LOGIN
            </button>
          </form>
        </div>

        {/* RIGHT */}
        <div className="login-right">
          <div className="login-lamp">
            <div className="login-lamp-wire" />
            <div className="login-lamp-head">
              <div className="login-lamp-light" />
            </div>
          </div>

          <div className="login-illustration">
            <div className="login-illus-circle">
              <div className="login-illus-inner">
                <img
                  src={Illustration}
                  alt="Illustration"
                  className="login-illus-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
