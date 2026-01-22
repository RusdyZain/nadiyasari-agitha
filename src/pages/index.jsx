import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import LogoStrip from "../components/LogoStrip";
import AcademicIdentity from "../components/AcademicIdentity";
import EducationTimeline from "../components/EducationTimeline";
import ExploreSection from "../components/ExploreSection";
import ExpertiseCards from "../components/ExpertiseCards";
import ResearchProjects from "../components/ResearchProjects";
import CommunityService from "../components/CommunityService";
import Leadership from "../components/Leadership";
import Recognition from "../components/Recognition";
import IntellectualProperty from "../components/IntellectualProperty";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <LogoStrip />
      <AcademicIdentity />
      <EducationTimeline />
      <ExploreSection />
      <ExpertiseCards />
      <ResearchProjects />
      <CommunityService />
      <Leadership />
      <Recognition />
      <IntellectualProperty />
      <CTASection />
      <Footer />
    </div>
  );
};

export default HomePage;
