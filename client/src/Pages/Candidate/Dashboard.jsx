import React from "react";

import WelcomeBanner from "../../Components/Candidate/WelcomeBanner";
import StatsCards from "../../Components/Candidate/StatsCards";
import AnalyticsChart from "../../Components/Candidate/AnalyticsChart";
import ResumeScore from "../../Components/Candidate/ResumeScore";
import SkillGapAnalysis from "../../Components/Candidate/SkillGapAnalysis";
import ProfileViews from "../../Components/Candidate/ProfileViews";
import RecommendedJobs from "../../Components/Candidate/RecommendedJobs";
import UpcomingInterviews from "../../Components/Candidate/UpcomingInterviews";
import Notifications from "../../Components/Candidate/Notifications";
import RecentApplications from "../../Components/Candidate/RecentApplications";
import ActivityTimeline from "../../Components/Candidate/ActivityTimeline";
import QuickActions from "../../Components/Candidate/QuickActions";

const Dashboard = () => {
  return (
    <div className="container py-4">
      <WelcomeBanner />
      <StatsCards />
      <AnalyticsChart />

      <div className="row">
        <div className="col-lg-8">
          <RecommendedJobs />
          <RecentApplications />
          <ActivityTimeline />
        </div>

        <div className="col-lg-4">
          <ResumeScore />
          <SkillGapAnalysis />
          <ProfileViews />
          <UpcomingInterviews />
          <Notifications />
          <QuickActions />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;