import React from "react";

import WelcomeBanner from "../../components/candidate/WelcomeBanner";
import StatsCards from "../../components/candidate/StatsCards";
import AnalyticsChart from "../../components/candidate/AnalyticsChart";
import ResumeScore from "../../components/candidate/ResumeScore";
import SkillGapAnalysis from "../../components/candidate/SkillGapAnalysis";
import ProfileViews from "../../components/candidate/ProfileViews";
import RecommendedJobs from "../../components/candidate/RecommendedJobs";
import UpcomingInterviews from "../../components/candidate/UpcomingInterviews";
import Notifications from "../../components/candidate/Notifications";
import RecentApplications from "../../components/candidate/RecentApplications";
import ActivityTimeline from "../../components/candidate/ActivityTimeline";
import QuickActions from "../../components/candidate/QuickActions";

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