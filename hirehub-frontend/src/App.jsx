import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/auth/LandingPage";
import LoginPage from "./pages/auth/Login";
import RegisterPage from "./pages/auth/RegisterRole";

import Dashboard from "./pages/recruiter/Dashboard";
import CreateJob from "./pages/recruiter/CreateJob";
import JobApplicants from "./pages/recruiter/JobApplicants";
import PostJob from "./pages/recruiter/PostJob";
import RecruiterSettings from "./pages/recruiter/recruiterSettings";

import JobSeekerLayout from "./components/layout/jobseeker/JobSeekerLayout";
import JobSeekerDashboard from "./pages/user/JobSeekerDashboard";
import JobsPage from "./pages/user/JobsPage";
import ActivityPage from "./pages/user/ActivityPage";
import UserSettings from "./pages/user/UserSettings";


export default function App() {
  return (
    <Routes>

      {/* AUTH */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* RECRUITER */}
      <Route path="/recruiter/dashboard" element={<Dashboard />} />
      <Route path="/recruiter/jobs" element={<CreateJob />} />
      <Route path="/recruiter/post-job" element={<PostJob />} />
      <Route path="/recruiter/jobs/:jobId/applicants" element={<JobApplicants />} />
      <Route path="/recruiter/settings" element={<RecruiterSettings />} />

      {/* ✅ JOB SEEKER LAYOUT (IMPORTANT) */}
      <Route path="/user" element={<JobSeekerLayout />}>
        <Route path="dashboard" element={<JobSeekerDashboard />} />
        <Route path="jobs" element={<JobsPage />} />
         <Route path="/user/activity" element={<ActivityPage />} />
         <Route path="profile" element={<UserSettings />} />
         
      </Route>
      

    </Routes>
  );
}