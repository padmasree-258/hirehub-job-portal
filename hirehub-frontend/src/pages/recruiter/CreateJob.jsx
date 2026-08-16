import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import PageWrapper from "../../components/layout/PageWrapper";
import RecruiterSidebar from "../../components/layout/RecruiterSidebar";
import RecruiterTopbar from "../../components/layout/RecruiterTopbar";

import AddJobModal from "../../components/jobs/AddJobModal";
import EditJobModal from "../../components/jobs/EditJobModal";
import ViewJobModal from "../../components/jobs/ViewJobModal";
import JobCard from "../../components/jobs/JobCard";

import {
  getRecruiterProfile,
  getMyJobs,
  getClosedJobs,
  closeJob,
} from "../../services/recruiterApi";

export default function CreateJob() {
  const navigate = useNavigate();

  const [recruiter, setRecruiter] = useState({});
  const [activeJobs, setActiveJobs] = useState([]);
  const [closedJobs, setClosedJobs] = useState([]);
  const [activeTab, setActiveTab] = useState("active");

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [viewJob, setViewJob] = useState(null);

  useEffect(() => {
    loadJobsData();
  }, []);

  const loadJobsData = async () => {
    try {
      const profile = await getRecruiterProfile();
      const myJobs = await getMyJobs();
      const closed = await getClosedJobs();

      setRecruiter(profile || {});
      setActiveJobs(myJobs || []);
      setClosedJobs(closed || []);
    } catch (err) {
      console.log("Jobs Load Error:", err);
    }
  };

  const handleCloseJob = async (id) => {
    try {
      await closeJob(id);
      alert("Job Closed Successfully");
      loadJobsData();
    } catch (err) {
      console.log(err);
      alert("Unable to close job");
    }
  };

  return (
    <PageWrapper>

      {/* SIDEBAR (FIXED - NEVER SCROLLS) */}
      <div className="w-64 fixed top-0 left-0 h-screen z-50">
  <RecruiterSidebar />
</div>

      {/* MAIN CONTENT (ONLY THIS SCROLLS) */}
      <div className="flex-1 lg:ml-64 h-screen overflow-y-auto overflow-x-hidden">

        <div className="p-4 sm:p-6 md:p-8 lg:p-10">

          <RecruiterTopbar recruiter={recruiter} />

          {/* TOP TABS */}
          <div className="flex flex-wrap justify-between items-center mb-10 mt-6 gap-4">

            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => setActiveTab("active")}
                className={`px-4 sm:px-6 py-2 rounded-xl transition text-sm sm:text-base ${
                  activeTab === "active"
                    ? "bg-indigo-500 text-white"
                    : "bg-white/5 text-gray-300"
                }`}
              >
                Active Jobs
              </button>

              <button
                onClick={() => setActiveTab("closed")}
                className={`px-4 sm:px-6 py-2 rounded-xl transition text-sm sm:text-base ${
                  activeTab === "closed"
                    ? "bg-indigo-500 text-white"
                    : "bg-white/5 text-gray-300"
                }`}
              >
                Closed Jobs
              </button>
            </div>

          </div>

          {/* ACTIVE JOBS */}
          {activeTab === "active" && (
            <div className="space-y-4 pb-10">
              {activeJobs.length > 0 ? (
                activeJobs.map((job) => (
                  <JobCard
                    key={job.id || job.job_id}
                    job={job}
                    onView={() => setViewJob(job)}
                    onEdit={() => setSelectedJob(job)}
                    onClose={() =>
                      handleCloseJob(job.id || job.job_id)
                    }
                    onApplicants={() =>
                      navigate(
                        `/recruiter/jobs/${job.id || job.job_id}/applicants`
                      )
                    }
                  />
                ))
              ) : (
                <p className="text-gray-400">No Active Jobs Found</p>
              )}
            </div>
          )}

          {/* CLOSED JOBS */}
          {activeTab === "closed" && (
            <div className="space-y-4 pb-10">
              {closedJobs.length > 0 ? (
                closedJobs.map((job) => (
                  <JobCard
                    key={job.id || job.job_id}
                    job={job}
                    isClosed={true}
                  />
                ))
              ) : (
                <p className="text-gray-400">No Closed Jobs Found</p>
              )}
            </div>
          )}

        </div>
      </div>

      {/* MODALS (NO CHANGE) */}
      {showAddModal && (
        <AddJobModal
          onClose={() => setShowAddModal(false)}
          onAdded={loadJobsData}
        />
      )}

      {selectedJob && (
        <EditJobModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onUpdated={loadJobsData}
        />
      )}

      {viewJob && (
        <ViewJobModal
          job={viewJob}
          onClose={() => setViewJob(null)}
        />
      )}

    </PageWrapper>
  );
}