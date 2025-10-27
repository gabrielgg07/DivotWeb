import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <ul>
        <li><NavLink to="/features">Features</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/ratings">Ratings</NavLink></li>
        <li><NavLink to="/download">Download</NavLink></li>
        <li><NavLink to="/help">Help</NavLink></li>
      </ul>
    </nav>
  );
}
