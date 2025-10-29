import React from "react";
import HeroSection from "../Components/HeroSection.jsx";
import AboutPreview from "../Components/AboutPreview.jsx";
import ProgramsSection from "../Components/ProgramsSection.jsx";
import FacilitiesSection from "../Components/FacilitiesSection.jsx";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ProgramsSection />
      <FacilitiesSection />
    </>
  );
};

export default HomePage;
