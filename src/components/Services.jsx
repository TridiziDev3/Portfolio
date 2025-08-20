import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import "./Services.css";

export default function Services() {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  return (
    <div className={`services ${theme}`}>
      <h1>Services Page</h1>
      <ul>
        <li>Web Development</li>
        <li>App Development</li>
        <li>UI/UX Design</li>
      </ul>
      <button onClick={() => navigate("/")}>Go to Home</button>
    </div>
  );
}
