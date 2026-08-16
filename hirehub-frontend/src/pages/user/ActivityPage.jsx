import { useState, useEffect } from "react";
import StatusModal from "../../components/jobs/StatusModal";

const API_BASE = "http://127.0.0.1:5000";
const TOKEN = () => localStorage.getItem("token") || "";

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${TOKEN()}`,
});

const Icon = ({ name, size = 18 }) => {
  const icons = {
    bookmark: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    ),
    briefcase: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  };

  return icons[name] || null;
};

export default function ActivityPage() {
  const [activeTab, setActiveTab] = useState("applications");
  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const [appRes, savedRes] = await Promise.all([
          fetch(`${API_BASE}/user/applications/my-jobs`, {
            headers: authHeaders(),
          }),
          fetch(`${API_BASE}/user/saved-jobs/`, {
            headers: authHeaders(),
          }),
        ]);

        const appData = await appRes.json();
        const savedData = await savedRes.json();

        setApplications(
          Array.isArray(appData)
            ? appData
            : appData.jobs || appData.applications || appData.data || []
        );

        setSavedJobs(
          Array.isArray(savedData)
            ? savedData
            : savedData.saved_jobs || savedData.jobs || savedData.data || []
        );
      } catch {
        setApplications([]);
        setSavedJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const unsaveJob = async (jobId) => {
    try {
      await fetch(`${API_BASE}/user/saved-jobs/${jobId}`, {
        method: "DELETE",
        headers: authHeaders(),
      });

      setSavedJobs((prev) =>
        prev.filter((job) => (job.job_id || job.id) !== jobId)
      );
    } catch {}
  };

  const renderJobCard = (job, isSaved = false) => {
    const jobId = job.application_id || job.job_id || job.id;

    return (
      <div
        key={jobId}
        style={{
          background: "#1a1f35",
          border: "1px solid rgba(99,102,241,0.13)",
          borderRadius: 16,
          padding: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transition: "all 0.2s ease",
        }}
      >
        {/* LEFT */}
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              color: "#fff",
              fontSize: 15,
            }}
          >
            {(job.job_title || job.title || "J").slice(0, 2).toUpperCase()}
          </div>

          <div>
            <h3
              style={{
                margin: 0,
                color: "#e2e8f0",
                fontSize: 17,
                fontWeight: 700,
              }}
            >
              {job.job_title || job.title}
            </h3>

            <p
              style={{
                margin: "4px 0",
                color: "#64748b",
                fontSize: 13,
              }}
            >
              {job.location}
            </p>

            {!isSaved && (
              <p
                style={{
                  margin: 0,
                  color: "#475569",
                  fontSize: 12,
                }}
              >
                Progress: {job.progress_percent || 0}%
              </p>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {!isSaved ? (
            <>
              <span
                style={{
                  padding: "7px 14px",
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 700,
                  background:
                    job.current_stage === "Shortlisted"
                      ? "rgba(16,185,129,0.12)"
                      : job.current_stage === "Rejected"
                      ? "rgba(239,68,68,0.12)"
                      : "rgba(99,102,241,0.12)",
                  color:
                    job.current_stage === "Shortlisted"
                      ? "#6ee7b7"
                      : job.current_stage === "Rejected"
                      ? "#fca5a5"
                      : "#818cf8",
                }}
              >
                {job.current_stage || "Applied"}
              </span>

              <button
                onClick={() => setSelectedJob(job)}
                style={{
                  padding: "9px 16px",
                  borderRadius: 10,
                  border: "1px solid rgba(99,102,241,0.25)",
                  background: "transparent",
                  color: "#818cf8",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                View Status
              </button>
            </>
          ) : (
            <button
              onClick={() => unsaveJob(jobId)}
              style={{
                padding: 10,
                borderRadius: 10,
                background: "rgba(99,102,241,0.12)",
                border: "1px solid rgba(99,102,241,0.18)",
                color: "#818cf8",
                cursor: "pointer",
              }}
            >
              <Icon name="bookmark" />
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        padding: "28px 32px",
        minHeight: "100vh",
        background: "#0f1220",
      }}
    >
      <h1
        style={{
          margin: "0 0 4px",
          fontSize: 26,
          fontWeight: 800,
          color: "#e2e8f0",
        }}
      >
        My Activity
      </h1>

      <p
        style={{
          margin: "0 0 24px",
          color: "#64748b",
          fontSize: 14,
        }}
      >
        Track your applications and manage saved jobs
      </p>

      <div
        style={{
          display: "flex",
          gap: 4,
          background: "#1e2540",
          padding: 4,
          borderRadius: 12,
          width: "fit-content",
          marginBottom: 24,
        }}
      >
        <button
          onClick={() => setActiveTab("applications")}
          style={{
            padding: "10px 18px",
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontWeight: 700,
            background:
              activeTab === "applications"
                ? "linear-gradient(135deg,#4f46e5,#7c3aed)"
                : "transparent",
            color: activeTab === "applications" ? "#fff" : "#64748b",
          }}
        >
          <Icon name="briefcase" /> My Applications
        </button>

        <button
          onClick={() => setActiveTab("saved")}
          style={{
            padding: "10px 18px",
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontWeight: 700,
            background:
              activeTab === "saved"
                ? "linear-gradient(135deg,#4f46e5,#7c3aed)"
                : "transparent",
            color: activeTab === "saved" ? "#fff" : "#64748b",
          }}
        >
          <Icon name="bookmark" /> Saved Jobs
        </button>
      </div>

      {loading ? (
        <p style={{ color: "#64748b" }}>Loading...</p>
      ) : activeTab === "applications" ? (
        applications.length > 0 ? (
          <div style={{ display: "grid", gap: 16 }}>
            {applications.map((job) => renderJobCard(job))}
          </div>
        ) : (
          <p style={{ color: "#64748b" }}>No applications yet.</p>
        )
      ) : savedJobs.length > 0 ? (
        <div style={{ display: "grid", gap: 16 }}>
          {savedJobs.map((job) => renderJobCard(job, true))}
        </div>
      ) : (
        <p style={{ color: "#64748b" }}>No saved jobs yet.</p>
      )}

      <StatusModal
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
      />
    </div>
  );
}