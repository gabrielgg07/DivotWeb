import React from "react";
import "./Hero.css";
import Navbar from "./Navbar";
import logo from "../assets/logo.png"; // placeholder

export default function Hero() {
  return (

      <div className="hero">
        <img src={logo} alt="Divot Logo" className="hero-logo" />
        <Navbar />
        <div className="hero-overlay">
          <h1>Welcome to Divot</h1>
          <p>Your game. Your rankings. Your world.</p>
        </div>
      </div>

  );
}
