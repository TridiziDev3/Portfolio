import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import "./home.css";

export default function Home() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  return (
    <div className={`home ${theme}`}>
      <h1>Home Page</h1>
      <p>This is the home page in {theme} mode.</p>
      <button onClick={toggleTheme}>
        Toggle to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
      <br />
      <button onClick={() => navigate("/services")}>Go to Services</button>
    </div>
  );
}


























