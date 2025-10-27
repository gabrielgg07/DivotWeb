import React from "react";
import { Link } from "react-router-dom";   // works only if you're using React Router
import "./PrivacyFooter.css";

export default function PrivacyFooter() {
  return (
    <footer className="privacyFooter">
      <p>
        <Link to="/privacy" className="footer-link">
          Privacy Policy
        </Link>
      </p>
    </footer>
  );
}
