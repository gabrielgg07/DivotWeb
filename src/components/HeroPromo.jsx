import React from "react";
import "./HeroPromo.css";
import phoneMockup from "../assets/phone.png";   // placeholder
import appStore from "../assets/downloadOnStore.wine.svg";
import logo from "../assets/AppIcon.png";

export default function HeroPromo() {
  return (
    <section className="hero-promo">
      <div className="hero-content">
        <h1>Find Courses Fast</h1>
        <p>Free Course Ranking System</p>
        <button className="cta-button">Try for Free</button>

        <div className="app-promo-card">
            <div className="promo-left">
                <img src={logo} alt="Divot Logo" className="promo-logo" />
                <div className="promo-rating">
                <span className="promo-title">Let's Get Ranking!</span>
                <span></span>
                </div>
            </div>
            <div className="promo-divider"></div>
            <div className="promo-right">
                <img src={appStore} alt="Download on the App Store" className="promo-store" />
            </div>
        </div>
      </div>

      <div className="hero-visual">
        <img src={phoneMockup} alt="App on Phone" className="phone" />
      </div>
    </section>
  );
}
