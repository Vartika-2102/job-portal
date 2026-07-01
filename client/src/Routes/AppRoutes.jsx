import { Routes, Route } from "react-router-dom";

/* Public Pages */
import Home from "../pages/public/Home";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";
import ForgotPassword from "../pages/public/ForgotPassword";
import Jobs from "../pages/public/Jobs";
import JobDetails from "../pages/public/JobDetails";
import Companies from "../pages/public/Companies";
import Services from "../pages/public/Services";
import About from "../pages/public/About";
import Contact from "../pages/public/Contact";

/* Candidate Pages */
import CandidateDashboard from "../pages/candidate/Dashboard";
import Profile from "../pages/candidate/Profile";
import ResumeUpload from "../pages/candidate/ResumeUpload";
import SavedJobs from "../pages/candidate/SavedJobs";
import MyApplications from "../pages/candidate/MyApplications";
import Notifications from "../pages/candidate/Notifications";
import CandidateSettings from "../pages/candidate/Settings";

/* Recruiter Pages */
import RecruiterDashboard from "../pages/recruiter/Dashboard";
import PostJob from "../pages/recruiter/PostJob";
import ManageJobs from "../pages/recruiter/ManageJobs";
import EditJob from "../pages/recruiter/EditJob";
import ViewApplications from "../pages/recruiter/ViewApplications";
import CompanyProfile from "../pages/recruiter/CompanyProfile";
import Interviews from "../pages/recruiter/Interviews";
import RecruiterNotifications from "../pages/recruiter/Notifications";

/* Admin Pages */
import AdminDashboard from "../pages/admin/Dashboard";
import Users from "../pages/admin/Users";
import Recruiters from "../pages/admin/Recruiters";
import AdminJobs from "../pages/admin/Jobs";
import Analytics from "../pages/admin/Analytics";
import AdminSettings from "../pages/admin/Settings";

/* Layouts */
import MainLayout from "../layouts/MainLayout";
import CandidateLayout from "../layouts/CandidateLayout";
import RecruiterLayout from "../layouts/RecruiterLayout";
import AdminLayout from "../layouts/AdminLayout";

/* Protected Route */
import ProtectedRoute from "../components/common/ProtectedRoute";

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
