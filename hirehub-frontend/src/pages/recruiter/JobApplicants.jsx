import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { X, CheckCircle, XCircle } from "lucide-react";

import PageWrapper from "../../components/layout/PageWrapper";
import RecruiterSidebar from "../../components/layout/RecruiterSidebar";
import RecruiterTopbar from "../../components/layout/RecruiterTopbar";

import { getRecruiterProfile, getApplicantsByJob } from "../../services/recruiterApi";

// ── Status config ──────────────────────────────────────
const STATUS_CONFIG = {
  Applied:     { dot: "bg-indigo-400",  badge: "bg-indigo-500/15 text-indigo-300  border-indigo-500/25"  },
  Viewed:      { dot: "bg-amber-400",   badge: "bg-amber-500/15  text-amber-300   border-amber-500/25"   },
  Shortlisted: { dot: "bg-emerald-400", badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25" },
  Rejected:    { dot: "bg-red-400",     badge: "bg-red-500/15    text-red-300     border-red-500/25"     },
};

const FILTERS = ["All", "Applied", "Viewed", "Shortlisted", "Rejected"];

const AVATAR_COLORS = [
  "bg-indigo-500", "bg-emerald-500", "bg-amber-500",
  "bg-red-500",    "bg-purple-500",  "bg-sky-500",
];

const getInitials = (name = "") =>
  name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

const getAvatarColor = (name = "") =>
  AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];

// ── Avatar ─────────────────────────────────────────────
function Avatar({ name, size = "w-10 h-10", textSize = "text-sm" }) {
  return (
    <div className={`${size} ${getAvatarColor(name)} rounded-full
                     flex items-center justify-center
                     text-white font-bold ${textSize} flex-shrink-0`}>
      {getInitials(name)}
    </div>
  );
}

// ── Status Badge ───────────────────────────────────────
function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || { badge: "bg-white/10 text-gray-400 border-white/10" };
  return (
    <span className={`text-[11px] font-bold px-3 py-1 rounded-full border
                      whitespace-nowrap ${cfg.badge}`}>
      {status}
    </span>
  );
}

// ── Profile Modal ──────────────────────────────────────
function ProfileModal({ applicant, onClose, onAction }) {
  if (!applicant) return null;

  const skills = applicant.skills?.split(",").map((s) => s.trim()).filter(Boolean) || [];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm
                 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#1a1f35] border border-white/10 rounded-2xl
                   w-full max-w-lg max-h-[90vh] overflow-y-auto
                   shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5
                     hover:bg-white/10 text-gray-400 transition"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 p-6 border-b border-white/10">
          <Avatar name={applicant.name} size="w-14 h-14" textSize="text-xl" />
          <div>
            <h3 className="font-bold text-white text-lg">{applicant.name}</h3>
            <p className="text-sm text-gray-400 mt-0.5">
              Applied for{" "}
              <span className="text-indigo-400 font-semibold">
                {applicant.job_title || "Backend Developer"}
              </span>
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">

          {/* Personal Details */}
          <Section title="PERSONAL DETAILS">
            <div className="grid grid-cols-2 gap-3">
              <Field label="EMAIL"       value={applicant.email} />
              <Field label="PHONE"       value={applicant.phone} />
              <Field label="LOCATION"    value={applicant.location} />
              <Field label="EXPERIENCE"  value={applicant.experience ? `${applicant.experience} Years` : null} />
            </div>
          </Section>

          {/* Education */}
          <Section title="EDUCATION">
            <div className="grid grid-cols-2 gap-3">
              <Field label="DEGREE"          value={applicant.degree} />
              <Field label="COLLEGE"         value={applicant.college} />
              <Field label="GRADUATION YEAR" value={applicant.graduation_year} />
              <Field label="CURRENT ROLE"    value={applicant.current_role} />
            </div>
          </Section>

          {/* Skills */}
          {skills.length > 0 && (
            <Section title="SKILLS">
              <div className="flex flex-wrap gap-2">
                {skills.map((sk) => (
                  <span key={sk}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full
                               bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                    {sk}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {/* Bio */}
          {applicant.bio && (
            <Section title="BIO">
              <p className="text-sm text-gray-400 leading-relaxed">{applicant.bio}</p>
            </Section>
          )}

          {/* Resume */}
          {applicant.resume_url && (
            <Section title="RESUME">
              <a
                href={applicant.resume_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold
                           text-indigo-400 border border-indigo-500/30
                           bg-indigo-500/10 px-4 py-2 rounded-xl hover:bg-indigo-500/20 transition"
              >
                📄 View Resume
              </a>
            </Section>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex gap-3 p-6 border-t border-white/10">
          <button
            onClick={() => onAction(applicant.application_id, "shortlist")}
            className="flex-1 py-2.5 rounded-xl font-bold text-sm text-white
                       bg-emerald-500 hover:bg-emerald-600 active:scale-95
                       flex items-center justify-center gap-2 transition-all"
          >
            <CheckCircle size={16} /> Shortlist
          </button>
          <button
            onClick={() => onAction(applicant.application_id, "reject")}
            className="flex-1 py-2.5 rounded-xl font-bold text-sm
                       text-red-400 border border-red-500/30 bg-red-500/10
                       hover:bg-red-500/20 active:scale-95
                       flex items-center justify-center gap-2 transition-all"
          >
            <XCircle size={16} /> Reject
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Field + Section helpers ────────────────────────────
function Section({ title, children }) {
  return (
    <div>
      <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-2.5">
        {title}
      </p>
      {children}
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
      <p className="text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-sm font-semibold text-white">{value || "—"}</p>
    </div>
  );
}

// ── Skeleton Card ──────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 animate-pulse
                    flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-white/10" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 bg-white/10 rounded w-36" />
        <div className="h-3 bg-white/10 rounded w-52" />
      </div>
      <div className="flex gap-2">
        <div className="h-8 w-24 bg-white/10 rounded-xl" />
        <div className="h-8 w-20 bg-white/10 rounded-xl" />
        <div className="h-8 w-16 bg-white/10 rounded-xl" />
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────
export default function JobApplicants() {
  const { jobId } = useParams();

  const [recruiter, setRecruiter]   = useState({});
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState("");
  const [filter, setFilter]         = useState("All");
  const [search, setSearch]         = useState("");
  const [selected, setSelected]     = useState(null);
  const [jobTitle, setJobTitle]     = useState("");

  useEffect(() => { fetchData(); }, [jobId]);

  const fetchData = async () => {
    setLoading(true); setError("");
    try {
      const [profile, res] = await Promise.all([
        getRecruiterProfile(),
        getApplicantsByJob(jobId),
      ]);
      setRecruiter(profile || {});
      setApplicants(res.applicants || []);
      if (res.job_title) setJobTitle(res.job_title);
    } catch (err) {
      console.error(err);
      setError("Failed to load applicants.");
    } finally {
      setLoading(false);
    }
  };

  // Optimistic status update
  const handleAction = (appId, action) => {
    const newStatus = action === "shortlist" ? "Shortlisted" : "Rejected";
    setApplicants((prev) =>
      prev.map((a) => a.application_id === appId ? { ...a, status: newStatus } : a)
    );
    setSelected(null);
  };

  const displayed = applicants.filter((a) => {
    const matchFilter = filter === "All" || a.status === filter;
    const matchSearch = !search ||
      a.name?.toLowerCase().includes(search.toLowerCase()) ||
      a.skills?.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const countFor = (s) =>
    s === "All" ? applicants.length : applicants.filter((a) => a.status === s).length;

  return (
    <PageWrapper>

      {/* ✅ Sidebar — always present */}
      <RecruiterSidebar />

      <div className="flex-1 p-10 overflow-y-auto min-h-screen">

        <RecruiterTopbar recruiter={recruiter} />

        {/* Page Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Applicants
              {jobTitle && (
                <span className="text-indigo-400"> — {jobTitle}</span>
              )}
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              {applicants.length} total applicant{applicants.length !== 1 ? "s" : ""}
            </p>
          </div>

          
          
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {FILTERS.map((f) => {
            const active = filter === f;
            const cfg = STATUS_CONFIG[f];
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold
                            border transition-all duration-200
                            ${active
                              ? f === "All"
                                ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/40"
                                : `${STATUS_CONFIG[f]?.badge || ""}`
                              : "bg-white/5 text-gray-400 border-white/10 hover:border-white/20 hover:text-white"
                            }`}
              >
                {cfg && (
                  <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                )}
                {f}
                <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full font-medium">
                  {countFor(f)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Loading */}
        {loading && (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-red-500/10 border border-red-500/25 rounded-2xl
                          px-5 py-4 text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && displayed.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <div className="text-5xl mb-4">👥</div>
            <p className="text-base font-medium text-gray-400">
              No applicants {filter !== "All" ? `with status "${filter}"` : ""} found.
            </p>
          </div>
        )}

        {/* Applicant Cards */}
        {!loading && !error && (
          <div className="space-y-3">
            {displayed.map((a) => (
              <div
                key={a.application_id}
                className="bg-white/5 border border-white/10 rounded-2xl
                           px-5 py-4 flex items-center gap-4
                           hover:border-indigo-500/35 hover:bg-white/[0.07]
                           transition-all duration-200"
              >
                {/* Avatar */}
                <Avatar name={a.name} />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-[15px]">{a.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {a.skills?.split(",").slice(0, 3).map(s => s.trim()).join(" · ") || "—"}
                    {a.experience ? ` · ${a.experience}yr exp` : ""}
                  </p>
                </div>

                {/* Status */}
                <StatusBadge status={a.status} />

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => setSelected(a)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold
                               bg-white/5 border border-white/10 text-gray-300
                               hover:border-indigo-500/40 hover:text-white
                               transition-all duration-200"
                  >
                    View Profile
                  </button>
                  <button
                    onClick={() => handleAction(a.application_id, "shortlist")}
                    className="px-4 py-2 rounded-xl text-xs font-semibold
                               bg-emerald-500/10 border border-emerald-500/25 text-emerald-400
                               hover:bg-emerald-500/20 transition-all duration-200"
                  >
                    Shortlist
                  </button>
                  <button
                    onClick={() => handleAction(a.application_id, "reject")}
                    className="px-4 py-2 rounded-xl text-xs font-semibold
                               bg-red-500/10 border border-red-500/25 text-red-400
                               hover:bg-red-500/20 transition-all duration-200"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Profile Modal */}
      {selected && (
        <ProfileModal
          applicant={selected}
          onClose={() => setSelected(null)}
          onAction={handleAction}
        />
      )}

    </PageWrapper>
  );
}
