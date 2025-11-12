// src/pages/Index.js
import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Index.css";

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <div className="overlay">
        <h1>🥗 Dhaba</h1>
        <p>Where Taste Meets Tech</p>

        <div className="btn-group">
          <Link to="/admin">
            <button className="role-btn">👨‍🍳 Admin Panel</button>
          </Link>
          <button className="role-btn" onClick={() => navigate("/client")}>
            🍴 Client Interface
          </button>
        </div>
      </div>
    </div>
  );
}
