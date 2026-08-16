import { useEffect, useState } from "react";
import PageWrapper from "../../components/layout/PageWrapper";
import RecruiterSidebar from "../../components/layout/RecruiterSidebar";
import RecruiterTopbar from "../../components/layout/RecruiterTopbar";
import SummaryCard from "../../components/dashboard/SummaryCard";
import RecentJobs from "../../components/dashboard/RecentJobs";
import RecentApplicants from "../../components/dashboard/RecentApplicants";

import {
  getRecruiterProfile,
  getMyJobs,
  getClosedJobs,
  getApplicantsByJob,
} from "../../services/recruiterApi";

export default function Dashboard() {
  const [recruiter, setRecruiter] = useState({});
  const [jobs, setJobs] = useState([]);
  const [closedJobs, setClosedJobs] = useState([]);
  const [allApplicants, setAllApplicants] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      /* PROFILE */
      const profile = await getRecruiterProfile();
      setRecruiter(profile || {});

      /* JOBS */
      const myJobsRes = await getMyJobs();
      const myJobs = Array.isArray(myJobsRes)
        ? myJobsRes
        : myJobsRes?.jobs || myJobsRes?.data || [];

      setJobs(myJobs);

      /* CLOSED JOBS */
      const closedRes = await getClosedJobs();
      const closed = Array.isArray(closedRes)
        ? closedRes
        : closedRes?.jobs || closedRes?.data || [];

      setClosedJobs(closed);

      /* APPLICANTS */
      let applicants = [];

      for (let job of myJobs) {
        const res = await getApplicantsByJob(job.id || job.job_id);

        const data = res?.applicants || res?.data || [];

        applicants = [...applicants, ...data];
      }

      setAllApplicants(applicants);
    } catch (err) {
      console.log("Dashboard API error", err);
    }
  };

  const shortlisted = allApplicants.filter(
    (a) => a.status?.toLowerCase() === "shortlisted"
  ).length;

  return (
    <PageWrapper>
      <RecruiterSidebar />

      {/* MAIN CONTENT */}
      <div className="flex-1 w-full pt-24 lg:pt-0 p-4 sm:p-6 md:p-8 lg:p-10">

        {/* TOPBAR */}
        <RecruiterTopbar recruiter={recruiter} />

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
          <SummaryCard title="Active Jobs" value={jobs.length} />
          <SummaryCard title="Closed Jobs" value={closedJobs.length} />
          <SummaryCard title="Applicants" value={allApplicants.length} />
          <SummaryCard title="Shortlisted" value={shortlisted} />
        </div>

        {/* DASHBOARD CONTENT */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
          <RecentJobs jobs={jobs} />
          <RecentApplicants applicants={allApplicants} />
        </div>
      </div>
    </PageWrapper>
  );
}