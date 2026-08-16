import { useState, useEffect } from "react";
import {
  Sparkles, Target, Briefcase, TrendingUp,
  MapPin, Clock, ChevronRight, Zap, BookmarkPlus
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API = "http://127.0.0.1:5000";

const COMPANY_COLORS = {
  TCS: { bg: "#1a56db22", text: "#3b82f6", short: "TCS" },
  INF: { bg: "#7c3aed22", text: "#a78bfa", short: "INF" },
  COG: { bg: "#0e749022", text: "#22d3ee", short: "COG" },
  HCL: { bg: "#b4530922", text: "#f59e0b", short: "HCL" },
  WIP: { bg: "#16653422", text: "#4ade80", short: "WIP" },
};

function getCompanyStyle(name = "") {
  const key = name.slice(0, 3).toUpperCase();
  return COMPANY_COLORS[key] || { bg: "#6366f122", text: "#818cf8", short: key };
}

export default function JobSeekerDashboard() {
  const [profile, setProfile] = useState(null);
  const [completion, setCompletion] = useState(0);
  const [allJobs, setAllJobs] = useState([]);
  const [relevantJobs, setRelevantJobs] = useState([]);
  const [myApps, setMyApps] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [savingId, setSavingId] = useState(null);
  const [savedIds, setSavedIds] = useState(new Set());

  // ⭐ RESUME STATES
  const [resumeResult, setResumeResult] = useState(null);
  const [resumeLoading, setResumeLoading] = useState(false);

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };

  useEffect(() => {
    if (!token) { navigate("/login"); return; }

    Promise.all([
      fetch(`${API}/user/profile/me`, { headers }).then(r => r.json()).catch(() => ({})),
      fetch(`${API}/user/profile/completion`, { headers }).then(r => r.json()).catch(() => ({})),
      fetch(`${API}/user/jobs/`, { headers }).then(r => r.json()).catch(() => []),
      fetch(`${API}/user/jobs/?filter=skills`, { headers }).then(r => r.json()).catch(() => []),
      fetch(`${API}/user/applications/my-applications`, { headers }).then(r => r.json()).catch(() => []),
      fetch(`${API}/user/saved-jobs/`, { headers }).then(r => r.json()).catch(() => []),
    ]).then(([prof, comp, jobs, relevant, apps, saved]) => {

      setProfile(prof?.profile || prof);
      setCompletion(comp?.completion_percentage ?? comp?.percent ?? 0);
      setAllJobs((jobs?.jobs || jobs || []).slice(0, 4));
      setRelevantJobs((relevant?.jobs || relevant || []).slice(0, 4));
      setMyApps(apps?.applications || apps || []);
      setSavedJobs(saved?.saved_jobs || saved || []);
      setSavedIds(new Set((saved?.saved_jobs || saved || []).map(s => s.job_id || s.id)));

    }).finally(() => setLoading(false));
  }, []);

  const firstName = profile?.first_name || profile?.name || "User";
  const activeApps = myApps.filter(a =>
    a.status && !["rejected", "withdrawn"].includes(a.status?.toLowerCase())
  ).length;

  const displayJobs = activeTab === "relevant" ? relevantJobs : allJobs;

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" :
    hour < 17 ? "Good afternoon" :
    "Good evening";

  // ⭐ RESUME ANALYSIS FUNCTION
  const handleResumeUpload = async (file) => {
    setResumeLoading(true);
    setResumeResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await fetch(`${API}/user/resume/analyze-resume`, {
        method: "POST",
        body: formData
      });

      const data = await res.json();

     const result = data?.analysis?.analysis;

console.log("RESUME RESULT:", result);

setResumeResult(result);
    } catch (err) {
      setResumeResult("Error analyzing resume");
    } finally {
      setResumeLoading(false);
    }
  };

  return (
    <div style={{ width: "100%", minHeight: "100vh" }}>
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "clamp(16px, 3vw, 24px)",
        boxSizing: "border-box"
      }}>

        {/* HEADER (UNCHANGED) */}
        <div style={{
          background: "linear-gradient(135deg, rgba(56,189,248,0.15), rgba(14,165,233,0.08))",
          border: "1px solid rgba(56,189,248,0.25)",
          borderRadius: "16px",
          padding: "clamp(20px, 4vw, 28px)",
          marginBottom: "28px"
        }}>
          <div style={{ fontSize: "13px", color: "#38bdf8", fontWeight: "600" }}>
            {greeting} 👋
          </div>

          <h1 style={{ fontSize: "24px", fontWeight: "800", color: "#f1f5f9" }}>
            Welcome back, <span style={{ color: "#7dd3fc" }}>{firstName}</span>
          </h1>
        </div>

        {/* ⭐ RESUME UPLOAD */}
        <div
          style={{
            padding: "14px",
            background: "rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.25)",
            borderRadius: "12px",
            marginBottom: "20px",
            cursor: "pointer",
            color: "#c4b5fd",
            textAlign: "center"
          }}
          onClick={() => {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = ".pdf";

            input.onchange = (e) => {
              const file = e.target.files[0];
              if (file) handleResumeUpload(file);
            };

            input.click();
          }}
        >
          {resumeLoading ? "Analyzing Resume..." : "📄 Click to Upload Resume & Analyze"}
        </div>

{resumeResult && (
  <div style={{
    background: "rgba(56,189,248,0.12)",
    border: "1px solid rgba(56,189,248,0.25)",
    padding: "16px",
    borderRadius: "12px",
    marginBottom: "20px",
    color: "#cbd5e1"
  }}>
    <h3 style={{ color: "#e2e8f0", marginBottom: 10 }}>
      Resume Analysis Result
    </h3>

    <div><b>ATS Score:</b> {resumeResult.ats_score}</div>

    <div><b>Skills:</b> {resumeResult.skills?.join(", ")}</div>

    <div><b>Strengths:</b> {resumeResult.strengths?.join(", ")}</div>

    <div><b>Weaknesses:</b> {resumeResult.weaknesses?.join(", ")}</div>

    <div><b>Jobs:</b> {resumeResult.jobs?.join(", ")}</div>

    <div>
      <b>Recommendations:</b>
      <ul>
        {resumeResult.recommendations?.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>
    </div>
  </div>
)}

        {/* STATS (UNCHANGED) */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "14px",
          marginBottom: "28px"
        }}>
          <StatCard value={myApps.length} label="Applied Jobs" />
          <StatCard value={activeApps} label="Active Apps" />
          <StatCard value={savedJobs.length} label="Saved Jobs" />
          <StatCard value={`${completion}%`} label="Profile Score" />
        </div>

        {/* FEATURES (UNCHANGED) */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <FeatureChip label="Smart Job Discovery" sub="AI-matched to your skills" />
          <FeatureChip label="Instant Matching" sub="Real-time relevance scoring" />
          <FeatureChip label="Career Insights" sub="Track application trends" />
        </div>

        {/* JOBS (UNCHANGED) */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "14px",
          marginTop: "20px"
        }}>
          {displayJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

      </div>
    </div>
  );
}

/* ===== COMPONENTS (UNCHANGED) ===== */

function StatCard({ value, label }) {
  return (
    <div style={{
      background: "rgba(56,189,248,0.12)",
      border: "1px solid rgba(56,189,248,0.25)",
      padding: "18px",
      borderRadius: "12px"
    }}>
      <div style={{ fontSize: "22px", color: "#f1f5f9", fontWeight: "800" }}>{value}</div>
      <div style={{ fontSize: "12px", color: "#94a3b8" }}>{label}</div>
    </div>
  );
}

function FeatureChip({ label, sub }) {
  return (
    <div style={{
      background: "rgba(56,189,248,0.12)",
      padding: "12px",
      borderRadius: "10px"
    }}>
      <div style={{ color: "#e0f2fe", fontSize: "12px", fontWeight: "700" }}>{label}</div>
      <div style={{ color: "#7dd3fc", fontSize: "10px" }}>{sub}</div>
    </div>
  );
}

function JobCard({ job }) {
  return (
    <div style={{
      background: "rgba(56,189,248,0.12)",
      padding: "18px",
      borderRadius: "14px"
    }}>
      <div style={{ color: "#f1f5f9", fontWeight: "700" }}>
        {job.title || job.job_title}
      </div>
      <div style={{ color: "#94a3b8", fontSize: "12px" }}>
        {job.company_name || job.company}
      </div>
    </div>
  );
}