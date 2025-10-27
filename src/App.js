import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Features from "./pages/Features";   // example page
import About from "./pages/About";   // example page
import Ratings from "./pages/Ratings";   // example page
import Download from "./pages/Download";   // example page
import Help from "./pages/Help";   // example page
import PrivacyPolicy from "./pages/PrivacyPolicy";   // example page


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features/>} />
        <Route path="/about" element={<About />} />
        <Route path="/ratings" element={<Ratings />} />
        <Route path="/download" element={<Download />} />
        <Route path="/help" element={<Help />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
      </Routes>
    </Router>
  );
}

export default App;
