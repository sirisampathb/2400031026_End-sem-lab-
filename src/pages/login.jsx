import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (user === "student" && pass === "1234") {
      localStorage.setItem("loggedIn", "true");
      navigate("/dashboard");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div style={{
      display: "flex", justifyContent: "center", alignItems: "center",
      height: "100vh", background: "#f4f4f4"
    }}>
      <div style={{
        width: "350px", padding: "20px", background: "#fff",
        borderRadius: "10px", boxShadow: "0 0 10px rgba(0,0,0,0.2)"
      }}>
        <h2 style={{ textAlign: "center" }}>Student Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%", padding: "10px",
            background: "#007bff", color: "white",
            border: "none", cursor: "pointer"
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
