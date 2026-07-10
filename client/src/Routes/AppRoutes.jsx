import { Routes, Route } from "react-router-dom";

/* Public Pages */
import Home from "../Pages/Public/Home";
import Login from "../Pages/Public/Login";
import Register from "../Pages/Public/Register";
import ForgotPassword from "../Pages/Public/ForgotPassword";
import Jobs from "../Pages/Public/Jobs";
import JobDetails from "../Pages/Public/JobDetails";
import Companies from "../Pages/Public/Companies";
import Services from "../Pages/Public/Services";
import About from "../Pages/Public/About";
import Contact from "../Pages/Public/Contact";

/* Candidate Pages */
import CandidateDashboard from "../Pages/Candidate/Dashboard";
import Profile from "../Pages/Candidate/Profile";
import ResumeUpload from "../Pages/Candidate/ResumeUpload";
import SavedJobs from "../Pages/Candidate/SavedJobs";
import MyApplications from "../Pages/Candidate/MyApplications";
import Notifications from "../Pages/Candidate/Notifications";
import CandidateSettings from "../Pages/Candidate/Settings";

/* Recruiter Pages */
import RecruiterDashboard from "../Pages/Recruiter/Dashboard";
import PostJob from "../Pages/Recruiter/PostJob";
import ManageJobs from "../Pages/Recruiter/ManageJobs";
import EditJob from "../Pages/Recruiter/EditJob";
import ViewApplications from "../Pages/Recruiter/ViewApplications";
import CompanyProfile from "../Pages/Recruiter/CompanyProfile";
import Interviews from "../Pages/Recruiter/Interviews";
import RecruiterNotifications from "../Pages/Recruiter/Notifications";

/* Admin Pages */
import AdminDashboard from "../Pages/Admin/Dashboard";
import Users from "../Pages/Admin/Users";
import Recruiters from "../Pages/Admin/Recruiters";
import AdminJobs from "../Pages/Admin/Jobs";
import Analytics from "../Pages/Admin/Analytics";
import AdminSettings from "../Pages/Admin/Settings";

/* Layouts */
import MainLayout from "../Layouts/MainLayout";
import CandidateLayout from "../Layouts/CandidateLayout";
import RecruiterLayout from "../Layouts/RecruiterLayout";
import AdminLayout from "../Layouts/AdminLayout";

/* Protected Route */
import ProtectedRoute from "../Components/common/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>

      {/* ================= PUBLIC ROUTES ================= */}

      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />

      <Route
        path="/login"
        element={
          <MainLayout>
            <Login />
          </MainLayout>
        }
      />

      <Route
        path="/register"
        element={
          <MainLayout>
            <Register />
          </MainLayout>
        }
      />

      <Route
        path="/forgot-password"
        element={
          <MainLayout>
            <ForgotPassword />
          </MainLayout>
        }
      />

      <Route
        path="/jobs"
        element={
          <MainLayout>
            <Jobs />
          </MainLayout>
        }
      />

      <Route
        path="/jobs/:id"
        element={
          <MainLayout>
            <JobDetails />
          </MainLayout>
        }
      />

      <Route
        path="/companies"
        element={
          <MainLayout>
            <Companies />
          </MainLayout>
        }
      />

      <Route
        path="/services"
        element={
         <MainLayout>
           <Services />
         </MainLayout>
        }
    />

      <Route
        path="/about"
        element={
          <MainLayout>
            <About />
          </MainLayout>
        }
      />

      <Route
        path="/contact"
        element={
          <MainLayout>
            <Contact />
          </MainLayout>
        }
      />

      {/* ================= CANDIDATE ROUTES ================= */}

      <Route
        path="/candidate/dashboard"
        element={
          <ProtectedRoute role="candidate">
            <CandidateLayout>
              <CandidateDashboard />
            </CandidateLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/candidate/profile"
        element={
          <ProtectedRoute role="candidate">
            <CandidateLayout>
              <Profile />
            </CandidateLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/candidate/resume"
        element={
          <ProtectedRoute role="candidate">
            <CandidateLayout>
              <ResumeUpload />
            </CandidateLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/candidate/saved-jobs"
        element={
          <ProtectedRoute role="candidate">
            <CandidateLayout>
              <SavedJobs />
            </CandidateLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/candidate/applications"
        element={
          <ProtectedRoute role="candidate">
            <CandidateLayout>
              <MyApplications />
            </CandidateLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/candidate/notifications"
        element={
          <ProtectedRoute role="candidate">
            <CandidateLayout>
              <Notifications />
            </CandidateLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/candidate/settings"
        element={
          <ProtectedRoute role="candidate">
            <CandidateLayout>
              <CandidateSettings />
            </CandidateLayout>
          </ProtectedRoute>
        }
      />

      {/* ================= RECRUITER ROUTES ================= */}

      <Route
        path="/recruiter/dashboard"
        element={
          <ProtectedRoute role="recruiter">
            <RecruiterLayout>
              <RecruiterDashboard />
            </RecruiterLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/recruiter/post-job"
        element={
          <ProtectedRoute role="recruiter">
            <RecruiterLayout>
              <PostJob />
            </RecruiterLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/recruiter/manage-jobs"
        element={
          <ProtectedRoute role="recruiter">
            <RecruiterLayout>
              <ManageJobs />
            </RecruiterLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/recruiter/edit-job/:id"
        element={
          <ProtectedRoute role="recruiter">
            <RecruiterLayout>
              <EditJob />
            </RecruiterLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/recruiter/applications"
        element={
          <ProtectedRoute role="recruiter">
            <RecruiterLayout>
              <ViewApplications />
            </RecruiterLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/recruiter/company-profile"
        element={
          <ProtectedRoute role="recruiter">
            <RecruiterLayout>
              <CompanyProfile />
            </RecruiterLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/recruiter/interviews"
        element={
          <ProtectedRoute role="recruiter">
            <RecruiterLayout>
              <Interviews />
            </RecruiterLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/recruiter/notifications"
        element={
          <ProtectedRoute role="recruiter">
            <RecruiterLayout>
              <RecruiterNotifications />
            </RecruiterLayout>
          </ProtectedRoute>
        }
      />

      {/* ================= ADMIN ROUTES ================= */}

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout>
              <Users />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/recruiters"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout>
              <Recruiters />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/jobs"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout>
              <AdminJobs />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/analytics"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout>
              <Analytics />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout>
              <AdminSettings />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* ================= 404 PAGE ================= */}

      <Route
        path="*"
        element={
          <MainLayout>
            <h1>404 - Page Not Found</h1>
          </MainLayout>
        }
      />

    </Routes>
  );
};

export default AppRoutes;
