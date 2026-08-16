import { useState, useEffect, useCallback } from "react";

const API_BASE = "http://127.0.0.1:5000";
const TOKEN = () => localStorage.getItem("token") || "";
const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${TOKEN()}`,
});

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 18 }) => {
  const icons = {
    search: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    location: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    bookmark: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    ),
    bookmarkFilled: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.8">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    ),
    x: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    ),
    check: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    filter: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
      </svg>
    ),
  };
  return icons[name] || null;
};

// ─── JOB MODAL ────────────────────────────────────────────────────────────────
const JobModal = ({ job, onClose, onApply, applying, applied }) => {
  if (!job) return null;

  const skills = job.skills_required
    ? Array.isArray(job.skills_required)
      ? job.skills_required
      : job.skills_required.split(",").map(s => s.trim()).filter(Boolean)
    : [];

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.72)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000, backdropFilter: "blur(6px)",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "#1a1f35",
          border: "1px solid rgba(99,102,241,0.3)",
          borderRadius: 18,
          padding: "28px 32px",
          width: "min(580px, 95vw)",
          maxHeight: "88vh",
          overflowY: "auto",
          boxShadow: "0 24px 64px rgba(0,0,0,0.55)",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 800, fontSize: 18, color: "#fff", flexShrink: 0,
              letterSpacing: "-0.5px",
            }}>
              {(job.company_name || job.company || "C").slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: "#e2e8f0", lineHeight: 1.2 }}>
                {job.title || job.job_title}
              </h2>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: "#818cf8", fontWeight: 500 }}>
                {job.company_name || job.company}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8, padding: 6, cursor: "pointer", color: "#64748b",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        {/* Meta chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
          {job.location && (
            <Chip icon={<Icon name="location" size={12} />} label={job.location} color="default" />
          )}
          {job.experience_required !== undefined && job.experience_required !== null && (
            <Chip label={`${job.experience_required} yrs exp`} color="default" />
          )}
          {job.job_type && <Chip label={job.job_type} color="purple" />}
          {job.salary_range && <Chip label={job.salary_range} color="green" />}
          {job.work_mode && <Chip label={job.work_mode} color="blue" />}
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 20 }} />

        {/* Description */}
        {job.description && (
          <div style={{ marginBottom: 22 }}>
            <SectionLabel>About this role</SectionLabel>
            <p style={{ margin: 0, color: "#cbd5e1", fontSize: 14, lineHeight: 1.75 }}>{job.description}</p>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div style={{ marginBottom: 26 }}>
            <SectionLabel>Skills Required</SectionLabel>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {skills.map(skill => (
                <span key={skill} style={{
                  background: "rgba(139,92,246,0.12)",
                  color: "#c4b5fd",
                  fontSize: 12, fontWeight: 500,
                  padding: "5px 13px", borderRadius: 20,
                  border: "1px solid rgba(139,92,246,0.22)",
                }}>{skill}</span>
              ))}
            </div>
          </div>
        )}

        {/* Apply button */}
        <button
          onClick={() => !applied && onApply(job.id || job.job_id)}
          disabled={applying || applied}
          style={{
            width: "100%", padding: "14px", borderRadius: 11,
            background: applied
              ? "rgba(16,185,129,0.14)"
              : "linear-gradient(135deg,#4f46e5,#7c3aed)",
            color: applied ? "#6ee7b7" : "#fff",
            border: applied ? "1px solid rgba(16,185,129,0.3)" : "none",
            fontSize: 15, fontWeight: 700,
            cursor: applied || applying ? "default" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            letterSpacing: "0.3px",
            transition: "opacity 0.2s",
            opacity: applying ? 0.7 : 1,
          }}
        >
          {applied
            ? <><Icon name="check" size={16} />Applied</>
            : applying
              ? "Applying..."
              : "Apply Now"}
        </button>
      </div>
    </div>
  );
};

// ─── SMALL HELPERS ────────────────────────────────────────────────────────────
const SectionLabel = ({ children }) => (
  <p style={{
    margin: "0 0 10px", fontSize: 11, fontWeight: 700,
    color: "#475569", textTransform: "uppercase", letterSpacing: "0.8px",
  }}>{children}</p>
);

const Chip = ({ label, icon, color = "default" }) => {
  const colors = {
    default: { bg: "rgba(255,255,255,0.06)", color: "#94a3b8" },
    purple:  { bg: "rgba(99,102,241,0.14)",  color: "#a5b4fc" },
    green:   { bg: "rgba(16,185,129,0.12)",  color: "#6ee7b7" },
    blue:    { bg: "rgba(59,130,246,0.14)",  color: "#93c5fd" },
  };
  const c = colors[color] || colors.default;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      background: c.bg, color: c.color,
      fontSize: 12, fontWeight: 500,
      padding: "5px 11px", borderRadius: 20,
    }}>
      {icon}{label}
    </span>
  );
};

// ─── SKELETON CARD ────────────────────────────────────────────────────────────
const SkeletonCard = () => (
  <div style={{
    background: "#1a1f35", borderRadius: 14,
    border: "1px solid rgba(99,102,241,0.08)",
    padding: 20, animation: "shimmer 1.6s ease-in-out infinite alternate",
  }}>
    <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
      <div style={{ width: 42, height: 42, borderRadius: 10, background: "rgba(255,255,255,0.06)" }} />
      <div style={{ flex: 1 }}>
        <div style={{ height: 14, width: "60%", background: "rgba(255,255,255,0.06)", borderRadius: 6, marginBottom: 8 }} />
        <div style={{ height: 11, width: "35%", background: "rgba(255,255,255,0.04)", borderRadius: 6 }} />
      </div>
    </div>
    <div style={{ height: 10, width: "40%", background: "rgba(255,255,255,0.04)", borderRadius: 6, marginBottom: 14 }} />
    <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
      {[50, 65, 55].map((w, i) => (
        <div key={i} style={{ height: 22, width: w, background: "rgba(255,255,255,0.04)", borderRadius: 20 }} />
      ))}
    </div>
    <div style={{ height: 34, background: "rgba(255,255,255,0.04)", borderRadius: 8 }} />
  </div>
);

// ─── JOBS PAGE ────────────────────────────────────────────────────────────────
export default function JobsPage() {
  const [jobs, setJobs]               = useState([]);
  const [loading, setLoading]         = useState(true);
  const [search, setSearch]           = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [experience, setExperience]   = useState("");
  const [filterMode, setFilterMode]   = useState("all");
  const [selectedJob, setSelectedJob] = useState(null);
  const [applying, setApplying]       = useState(false);
  const [appliedJobs, setAppliedJobs] = useState(new Set());
  const [savedJobs, setSavedJobs]     = useState(new Set());
  const [aiResult, setAiResult] = useState("");
const [showAiModal, setShowAiModal] = useState(false);
const [aiLoading, setAiLoading] = useState(false);

  // Fetch jobs
  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      let url;
      if (filterMode === "relevant") {
        url = `${API_BASE}/user/jobs/?filter=skills`;
      } else if (search.trim()) {
        url = `${API_BASE}/user/jobs/search?keyword=${encodeURIComponent(search.trim())}`;
      } else {
        url = `${API_BASE}/user/jobs/`;
      }
      const res = await fetch(url, { headers: authHeaders() });
      const data = await res.json();
      setJobs(Array.isArray(data) ? data : data.jobs || []);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [filterMode, search]);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  // Pre-load applied & saved
  useEffect(() => {
    fetch(`${API_BASE}/user/applications/my-applications`, { headers: authHeaders() })
      .then(r => r.json())
      .then(d => {
        const list = Array.isArray(d) ? d : d.applications || [];
        setAppliedJobs(new Set(list.map(a => a.job_id)));
      })
      .catch(() => {});

    fetch(`${API_BASE}/user/saved-jobs/`, { headers: authHeaders() })
      .then(r => r.json())
      .then(d => {
        const list = Array.isArray(d) ? d : d.saved_jobs || [];
        setSavedJobs(new Set(list.map(j => j.job_id || j.id)));
      })
      .catch(() => {});
  }, []);

  const applyJob = async (jobId) => {
    setApplying(true);
    try {
      await fetch(`${API_BASE}/user/applications/apply/${jobId}`, {
        method: "POST", headers: authHeaders(),
      });
      setAppliedJobs(prev => new Set([...prev, jobId]));
    } catch {
      // optionally show error
    } finally {
      setApplying(false);
    }
  };
const getAiRecommendation = async (job) => {
  try {
    const res = await fetch(`${API_BASE}/user/jobs/ai-recommend`, {
      method: "POST",
      headers: {
        ...authHeaders(),
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        job_id: job.id || job.job_id
      })
    });

    const data = await res.json();
    alert(data.result);

  } catch (err) {
    console.log(err);
    alert("AI recommendation failed");
  }
};

  const toggleSave = async (jobId, e) => {
    e.stopPropagation();
    if (savedJobs.has(jobId)) {
      await fetch(`${API_BASE}/user/saved-jobs/${jobId}`, { method: "DELETE", headers: authHeaders() });
      setSavedJobs(prev => { const n = new Set(prev); n.delete(jobId); return n; });
    } else {
      await fetch(`${API_BASE}/user/saved-jobs/${jobId}`, { method: "POST", headers: authHeaders() });
      setSavedJobs(prev => new Set([...prev, jobId]));
    }
  };

  // Client-side filters (location & experience)
  const filtered = jobs.filter(j => {
    const loc = (j.location || "").toLowerCase();
    const exp = Number(j.experience_required) || 0;
    if (locationFilter && !loc.includes(locationFilter.toLowerCase())) return false;
    if (experience === "0-2" && exp > 2) return false;
    if (experience === "3-5" && (exp < 3 || exp > 5)) return false;
    if (experience === "5+" && exp < 5) return false;
    return true;
  });

  // Unique locations for dropdown
  const locations = [...new Set(jobs.map(j => j.location).filter(Boolean))];

  return (
    <div style={{ padding: "28px 32px", minHeight: "100vh", background: "#0f1220" }}>

      {/* Page title */}
      <h1 style={{ margin: "0 0 4px", fontSize: 26, fontWeight: 800, color: "#e2e8f0" }}>
        Browse Jobs
      </h1>
      <p style={{ margin: "0 0 24px", color: "#64748b", fontSize: 14 }}>
        Find opportunities that match your skills and ambition
      </p>

      {/* ── Search + Filters row ─────────────────────────────────────── */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>

        {/* Search input */}
        <div style={{ flex: "1 1 220px", position: "relative" }}>
          <span style={{
            position: "absolute", left: 12, top: "50%",
            transform: "translateY(-50%)", color: "#475569", pointerEvents: "none",
          }}>
            <Icon name="search" size={15} />
          </span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && fetchJobs()}
            placeholder="Role, skill, keyword..."
            style={{
              width: "100%", padding: "10px 14px 10px 36px",
              background: "#1e2540",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 10, color: "#e2e8f0", fontSize: 14,
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        {/* Location dropdown */}
        <select
          value={locationFilter}
          onChange={e => setLocationFilter(e.target.value)}
          style={{
            padding: "10px 14px", background: "#1e2540",
            border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10,
            color: locationFilter ? "#e2e8f0" : "#64748b", fontSize: 14, outline: "none",
          }}
        >
          <option value="">Location</option>
          {locations.map(l => <option key={l} value={l.toLowerCase()}>{l}</option>)}
        </select>

        {/* Experience dropdown */}
        <select
          value={experience}
          onChange={e => setExperience(e.target.value)}
          style={{
            padding: "10px 14px", background: "#1e2540",
            border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10,
            color: experience ? "#e2e8f0" : "#64748b", fontSize: 14, outline: "none",
          }}
        >
          <option value="">Experience</option>
          <option value="0-2">0 – 2 yrs</option>
          <option value="3-5">3 – 5 yrs</option>
          <option value="5+">5 + yrs</option>
        </select>

        {/* All / Relevant toggle */}
        <div style={{
          display: "flex", gap: 4,
          background: "#1e2540", padding: 4, borderRadius: 10,
        }}>
          {["all", "relevant"].map(m => (
            <button
              key={m}
              onClick={() => setFilterMode(m)}
              style={{
                padding: "8px 16px", borderRadius: 8, fontSize: 13,
                fontWeight: 600, cursor: "pointer",
                background: filterMode === m
                  ? "linear-gradient(135deg,#4f46e5,#7c3aed)"
                  : "transparent",
                color: filterMode === m ? "#fff" : "#64748b",
                border: "none", transition: "all 0.15s",
              }}
            >
              {m === "all" ? "All Jobs" : "✦ Relevant Only"}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs count */}
      <p style={{ margin: "0 0 20px", fontSize: 13, color: "#64748b" }}>
        {loading ? "Loading..." : `${filtered.length} job${filtered.length !== 1 ? "s" : ""} found`}
      </p>

      {/* ── Cards grid ───────────────────────────────────────────────── */}
      {loading ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px,1fr))", gap: 16 }}>
          {[1, 2, 3, 4, 5, 6].map(i => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "#475569" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <p style={{ margin: 0, fontSize: 16, color: "#64748b" }}>No jobs found. Try a different search.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px,1fr))", gap: 16 }}>
          {filtered.map(job => {
            const jobId = job.id || job.job_id;
            const isApplied = appliedJobs.has(jobId);
            const isSaved   = savedJobs.has(jobId);
            const skills = job.skills_required
              ? Array.isArray(job.skills_required)
                ? job.skills_required
                : job.skills_required.split(",").map(s => s.trim()).filter(Boolean)
              : [];

            return (
              <div
                key={jobId}
                style={{
                  background: "#1a1f35",
                  border: "1px solid rgba(99,102,241,0.13)",
                  borderRadius: 14, padding: 20,
                  position: "relative",
                  display: "flex", flexDirection: "column",
                  transition: "border-color 0.2s, transform 0.2s, box-shadow 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "rgba(99,102,241,0.38)";
                  e.currentTarget.style.transform   = "translateY(-2px)";
                  e.currentTarget.style.boxShadow   = "0 8px 32px rgba(79,70,229,0.12)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(99,102,241,0.13)";
                  e.currentTarget.style.transform   = "none";
                  e.currentTarget.style.boxShadow   = "none";
                }}
              >
                {/* Bookmark button */}
                <button
                  onClick={e => toggleSave(jobId, e)}
                  title={isSaved ? "Unsave" : "Save job"}
                  style={{
                    position: "absolute", top: 14, right: 14,
                    background: isSaved ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${isSaved ? "rgba(99,102,241,0.4)" : "rgba(255,255,255,0.09)"}`,
                    borderRadius: 8, padding: 7, cursor: "pointer",
                    color: isSaved ? "#818cf8" : "#475569",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.15s",
                  }}
                >
                  <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                </button>

                {/* Company avatar + title */}
                <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12, paddingRight: 36 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 11, flexShrink: 0,
                    background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 800, fontSize: 15, color: "#fff", letterSpacing: "-0.5px",
                  }}>
                    {(job.company_name || job.company || "C").slice(0, 2).toUpperCase()}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h3 style={{
                      margin: 0, fontSize: 15, fontWeight: 700, color: "#e2e8f0",
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                    }}>
                      {job.title || job.job_title}
                    </h3>
                    <p style={{ margin: "2px 0 0", fontSize: 12, color: "#64748b" }}>
                      {job.company_name || job.company}
                    </p>
                  </div>
                </div>

                {/* Location */}
                {job.location && (
                  <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#64748b", fontSize: 12, marginBottom: 12 }}>
                    <Icon name="location" size={12} />{job.location}
                  </div>
                )}

                {/* Skill chips */}
                {skills.length > 0 && (
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
                    {skills.slice(0, 4).map(s => (
                      <span key={s} style={{
                        background: "rgba(139,92,246,0.1)", color: "#a5b4fc",
                        fontSize: 11, fontWeight: 500, padding: "3px 9px", borderRadius: 20,
                      }}>{s}</span>
                    ))}
                    {skills.length > 4 && (
                      <span style={{ color: "#475569", fontSize: 11, padding: "3px 0" }}>+{skills.length - 4} more</span>
                    )}
                  </div>
                )}

                {/* Spacer */}
                <div style={{ flex: 1 }} />

                {/* Divider */}
                <div style={{ height: 1, background: "rgba(255,255,255,0.05)", margin: "12px 0" }} />

                {/* Actions */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8 }}>
                  <button
                    onClick={() => setSelectedJob(job)}
                    style={{
                      background: "none", border: "none", cursor: "pointer",
                      color: "#818cf8", fontSize: 13, fontWeight: 600,
                      padding: "7px 12px", borderRadius: 8,
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(99,102,241,0.08)"}
                    onMouseLeave={e => e.currentTarget.style.background = "none"}
                  >
                    View
                  </button>

                  <button
                    onClick={() => !isApplied &&  getAiRecommendation(job)}
                    disabled={isApplied}
                    style={{
                      padding: "8px 22px", borderRadius: 9,
                      fontSize: 13, fontWeight: 700, cursor: isApplied ? "default" : "pointer",
                      background: isApplied
                        ? "rgba(16,185,129,0.12)"
                        : "linear-gradient(135deg,#4f46e5,#7c3aed)",
                      color: isApplied ? "#6ee7b7" : "#fff",
                      border: isApplied ? "1px solid rgba(16,185,129,0.25)" : "none",
                      display: "flex", alignItems: "center", gap: 6,
                      transition: "opacity 0.2s",
                    }}
                  >
                    {isApplied ? <><Icon name="check" size={13} />Applied</> : "Apply Now"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Job detail modal */}
      <JobModal
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
        onApply={id => {
          applyJob(id);
          setSelectedJob(prev => prev); // keep modal open to show state change
        }}
        applying={applying}
        applied={selectedJob ? appliedJobs.has(selectedJob.id || selectedJob.job_id) : false}
      />
      {showAiModal && (
  <div
    onClick={() => setShowAiModal(false)}
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.75)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999
    }}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        width: "500px",
        background: "#1a1f35",
        padding: "28px",
        borderRadius: "18px",
        border: "1px solid rgba(99,102,241,0.35)"
      }}
    >
      <h2 style={{ color: "#a5b4fc" }}>
        ✦ AI Recommendation
      </h2>

      <div
        style={{
          marginTop: "18px",
          color: "#e2e8f0",
          whiteSpace: "pre-wrap",
          lineHeight: "1.8"
        }}
      >
        {aiLoading ? "Analyzing..." : aiResult}
      </div>

      <button
        onClick={() => setShowAiModal(false)}
        style={{
          marginTop: "20px",
          padding: "10px 18px",
          border: "none",
          borderRadius: "12px",
          background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
          color: "#fff",
          cursor: "pointer"
        }}
      >
        Close
      </button>
    </div>
  </div>
)}

      <style>{`
        @keyframes shimmer {
          from { opacity: 0.55; }
          to   { opacity: 1; }
        }
        input::placeholder { color: #475569; }
        select option { background: #1e2540; color: #e2e8f0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.25); border-radius: 3px; }
      `}</style>
    </div>
  );
}
