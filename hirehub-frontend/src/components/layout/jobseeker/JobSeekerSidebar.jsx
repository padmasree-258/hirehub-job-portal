import { useState, useEffect } from "react";
import StatusModal from "../../components/jobs/StatusModal";
import JobSeekerSidebar from "../../layout/jobseeker/JobSeekerSidebar";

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
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 1-2 2v2" />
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

  // ✅ MOBILE SIDEBAR STATE (FIX)
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [appRes, savedRes] = await Promise.all([
          fetch(`${API_BASE}/user/applications/my-jobs`, { headers: authHeaders() }),
          fetch(`${API_BASE}/user/saved-jobs/`, { headers: authHeaders() }),
        ]);

        const appData = await appRes.json();
        const savedData = await savedRes.json();

        setApplications(Array.isArray(appData) ? appData : appData.jobs || []);
        setSavedJobs(Array.isArray(savedData) ? savedData : savedData.jobs || []);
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
          padding: "16px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          width: "100%",
        }}
      >
        {/* LEFT */}
        <div style={{ display: "flex", gap: 12, alignItems: "center", flex: "1 1 220px" }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              color: "#fff",
              flexShrink: 0,
            }}
          >
            {(job.job_title || "J").slice(0, 2).toUpperCase()}
          </div>

          <div style={{ minWidth: 0 }}>
            <h3 style={{
              margin: 0,
              color: "#e2e8f0",
              fontSize: "clamp(14px, 2vw, 16px)",
              wordBreak: "break-word"
            }}>
              {job.job_title}
            </h3>

            <p style={{ margin: "4px 0", color: "#64748b", fontSize: 12 }}>
              {job.location}
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          justifyContent: "flex-end",
          width: "100%"
        }}>
          {!isSaved ? (
            <span style={{
              padding: "6px 10px",
              borderRadius: 20,
              fontSize: 12,
              background: "rgba(99,102,241,0.12)",
              color: "#818cf8",
            }}>
              {job.current_stage || "Applied"}
            </span>
          ) : (
            <button
              onClick={() => unsaveJob(jobId)}
              style={{
                padding: 8,
                borderRadius: 10,
                background: "rgba(99,102,241,0.12)",
                border: "1px solid rgba(99,102,241,0.18)",
                color: "#818cf8",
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
    <div style={{
      display: "flex",
      flexDirection: "row",
      minHeight: "100vh",
      background: "#0f1220",
      overflowX: "hidden",
    }}>

      {/* ✅ DESKTOP SIDEBAR */}
      <div className="hidden lg:block">
        <JobSeekerSidebar />
      </div>

      {/* ✅ MOBILE MENU BUTTON */}
      <div className="lg:hidden fixed top-3 left-3 z-50">
        <button
          onClick={() => setSidebarOpen(true)}
          style={{
            background: "#1e2540",
            color: "#fff",
            padding: "8px 10px",
            borderRadius: 8,
          }}
        >
          ☰
        </button>
      </div>

      {/* ✅ MOBILE SIDEBAR */}
      {sidebarOpen && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 100,
          display: "flex",
        }}>
          <div
            onClick={() => setSidebarOpen(false)}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
            }}
          />
          <div style={{ width: 260, background: "#0f1220", zIndex: 101 }}>
            <JobSeekerSidebar />
          </div>
        </div>
      )}

      {/* MAIN */}
      <div style={{
        flex: 1,
        padding: "16px",
        width: "100%",
        overflowX: "hidden",
      }}>

        <h1 style={{ color: "#e2e8f0", fontSize: 22 }}>
          My Activity
        </h1>

        {/* TABS */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 20
        }}>
          <button onClick={() => setActiveTab("applications")}>
            My Applications
          </button>
          <button onClick={() => setActiveTab("saved")}>
            Saved Jobs
          </button>
        </div>

        {/* CONTENT */}
        {loading ? (
          <p style={{ color: "#64748b" }}>Loading...</p>
        ) : activeTab === "applications" ? (
          <div style={{ display: "grid", gap: 12 }}>
            {applications.map((job) => renderJobCard(job))}
          </div>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {savedJobs.map((job) => renderJobCard(job, true))}
          </div>
        )}

        <StatusModal job={selectedJob} onClose={() => setSelectedJob(null)} />
      </div>
    </div>
  );
}