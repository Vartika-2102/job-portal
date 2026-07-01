import React from "react";

import HeroSection from "../../Components/Home/HeroSection";
import TrustedCompanies from "../../Components/Home/TrustedCompanies";
import StatsSection from "../../Components/Home/StatsSection";
import FeaturedJobs from "../../Components/Home/FeaturedJobs";
import JobCategories from "../../Components/Home/JobCategories";
import HowItWorks from "../../Components/Home/HowItWorks";
import CandidateSection from "../../Components/Home/CandidateSection";
import RecruiterSection from "../../Components/Home/RecruiterSection";
import SuccessStories from "../../Components/Home/SuccessStories";
import DashboardPreview from "../../Components/Home/DashboardPreview";
import ResumeBuilder from "../../Components/Home/ResumeBuilder";
import AIFeatures from "../../Components/Home/AIFeatures";
import WhyChooseUs from "../../Components/Home/WhyChooseUs";
import CTASection from "../../Components/Home/CTASection";
const Home = () => {
  return (
    <>
      <HeroSection />
      <TrustedCompanies />
      <StatsSection />
      <FeaturedJobs />
      <JobCategories />
      <HowItWorks />
      <CandidateSection />
      <RecruiterSection />
      <SuccessStories />
      <DashboardPreview />
      <ResumeBuilder />
      <AIFeatures />
      <WhyChooseUs />
      <CTASection />
    </>
  );
};

export default Home;