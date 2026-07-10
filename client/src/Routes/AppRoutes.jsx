import { Routes, Route } from "react-router-dom";

/* Public Pages */
import Home from "../Pages/public/Home";
import Login from "../Pages/public/Login";
import Register from "../Pages/public/Register";
import ForgotPassword from "../Pages/public/ForgotPassword";
import Jobs from "../Pages/public/Jobs";
import JobDetails from "../Pages/public/JobDetails";
import Companies from "../Pages/public/Companies";
import Services from "../Pages/public/Services";
import About from "../Pages/public/About";
import Contact from "../Pages/public/Contact";

/* Candidate Pages */
import CandidateDashboard from "../Pages/candidate/Dashboard";
import Profile from "../Pages/candidate/Profile";
import ResumeUpload from "../Pages/candidate/ResumeUpload";
import SavedJobs from "../Pages/candidate/SavedJobs";
import MyApplications from "../Pages/candidate/MyApplications";
import Notifications from "../Pages/candidate/Notifications";
import CandidateSettings from "../Pages/candidate/Settings";

/* Recruiter Pages */
import RecruiterDashboard from "../Pages/recruiter/Dashboard";
import PostJob from "../Pages/recruiter/PostJob";
import ManageJobs from "../Pages/recruiter/ManageJobs";
import EditJob from "../Pages/recruiter/EditJob";
import ViewApplications from "../Pages/recruiter/ViewApplications";
import CompanyProfile from "../Pages/recruiter/CompanyProfile";
import Interviews from "../Pages/recruiter/Interviews";
import RecruiterNotifications from "../Pages/recruiter/Notifications";

/* Admin Pages */
import AdminDashboard from "../Pages/admin/Dashboard";
import Users from "../Pages/admin/Users";
import Recruiters from "../Pages/admin/Recruiters";
import AdminJobs from "../Pages/admin/Jobs";
import Analytics from "../Pages/admin/Analytics";
import AdminSettings from "../Pages/admin/Settings";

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
