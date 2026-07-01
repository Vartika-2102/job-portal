import React from "react";

import WelcomeBanner from "../../Components/recruiter/dashboard/WelcomeBanner";
import StatsCards from "../../Components/recruiter/dashboard/StatsCards";
import MonthlyHiringTrend from "../../Components/recruiter/dashboard/MonthlyHiringTrend";
import CandidatePipeline from "../../Components/recruiter/dashboard/CandidatePipeline";
import AIRecruitmentScore from "../../Components/recruiter/dashboard/AIRecruitmentScore";
import RecruiterProfileSummary from "../../Components/recruiter/dashboard/RecruiterProfileSummary";
import QuickActions from "../../Components/recruiter/dashboard/QuickActions";

import ApplicationsChart from "../../Components/recruiter/charts/ApplicationsChart";
import HiringFunnelChart from "../../Components/recruiter/charts/HiringFunnelChart";
import BarAnalyticsChart from "../../Components/recruiter/charts/BarAnalyticsChart";
import PieAnalyticsChart from "../../Components/recruiter/charts/PieAnalyticsChart";

import RecentApplicants from "../../Components/recruiter/applicants/RecentApplicants";

import UpcomingInterviews from "../../Components/recruiter/interviews/UpcomingInterviews";

import JobPerformance from "../../Components/recruiter/jobs/JobPerformance";
import TopPerformingJobs from "../../Components/recruiter/jobs/TopPerformingJobs";

import NotificationsCenter from "../../Components/recruiter/notifications/NotificationsCenter";

import TeamActivityFeed from "../../Components/recruiter/activity/TeamActivityFeed";

import CalendarWidget from "../../Components/recruiter/calendar/CalendarWidget";

const Dashboard = () => {
  return (
    <div className="container-fluid py-4">

      {/* Welcome Banner */}
      <WelcomeBanner />

      {/* Stats */}
      <StatsCards />

      {/* Charts Row */}
      <div className="row g-4 mt-2">

        <div className="col-lg-8">
          <ApplicationsChart />
        </div>

        <div className="col-lg-4">
          <HiringFunnelChart />
        </div>

      </div>

      {/* Analytics */}
      <div className="row g-4 mt-2">

        <div className="col-lg-6">
          <BarAnalyticsChart />
        </div>

        <div className="col-lg-6">
          <PieAnalyticsChart />
        </div>

      </div>

      {/* Hiring Trend + Pipeline */}
      <div className="row g-4 mt-2">

        <div className="col-lg-6">
          <MonthlyHiringTrend />
        </div>

        <div className="col-lg-6">
          <CandidatePipeline />
        </div>

      </div>

      {/* AI + Profile */}
      <div className="row g-4 mt-2">

        <div className="col-lg-6">
          <AIRecruitmentScore />
        </div>

        <div className="col-lg-6">
          <RecruiterProfileSummary />
        </div>

      </div>

      {/* Applicants + Interviews */}
      <div className="row g-4 mt-2">

        <div className="col-lg-6">
          <RecentApplicants />
        </div>

        <div className="col-lg-6">
          <UpcomingInterviews />
        </div>

      </div>

      {/* Jobs Section */}
      <div className="row g-4 mt-2">

        <div className="col-lg-6">
          <JobPerformance />
        </div>

        <div className="col-lg-6">
          <TopPerformingJobs />
        </div>

      </div>

      {/* Activity + Notifications */}
      <div className="row g-4 mt-2">

        <div className="col-lg-6">
          <NotificationsCenter />
        </div>

        <div className="col-lg-6">
          <TeamActivityFeed />
        </div>

      </div>

      {/* Calendar + Quick Actions */}
      <div className="row g-4 mt-2">

        <div className="col-lg-6">
          <CalendarWidget />
        </div>

        <div className="col-lg-6">
          <QuickActions />
        </div>

      </div>

    </div>
  );
};

export default Dashboard;