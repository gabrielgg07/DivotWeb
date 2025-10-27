import React from "react";
import "./Home.css"
import Hero from "../components/Hero";
import HeroPromo from "../components/HeroPromo";
import Footer from "../components/PrivacyFooter";

export default function Home() {
  return (
    <div className="Home">
      <Hero />
      <HeroPromo />
      <Footer />
    </div>

  );
}
