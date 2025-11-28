import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/");
  };

  return (
    <div style={{
      display: "flex", justifyContent: "center", alignItems: "center",
      height: "100vh", background: "#e8f0fe"
    }}>
      <div style={{
        width: "350px", padding: "20px", background: "#fff",
        borderRadius: "10px", boxShadow: "0 0 10px rgba(0,0,0,0.2)"
      }}>
        <h2 style={{ textAlign: "center" }}>Welcome Student</h2>
        <p style={{ textAlign: "center" }}>You are now logged in.</p>

        <button
          onClick={handleLogout}
          style={{
            width: "100%", padding: "10px",
            background: "red", color: "white",
            border: "none", cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
