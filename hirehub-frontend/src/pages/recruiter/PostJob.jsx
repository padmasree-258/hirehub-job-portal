import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBriefcase, FaMapMarkerAlt, FaFileAlt,
  FaTags, FaCheckCircle,
  FaSpinner, FaChevronDown,
} from "react-icons/fa";

import RecruiterSidebar from "../../components/layout/RecruiterSidebar";
import RecruiterTopbar from "../../components/layout/RecruiterTopbar";
import { getRecruiterProfile, addJob } from "../../services/recruiterApi";

// ── Constants ──────────────────────────────────────────
const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship", "Freelance"];
const WORK_MODES = ["On-site", "Remote", "Hybrid"];
const EXP_LEVELS = ["0-1 years", "1-2 years", "2-4 years", "4-6 years", "6-10 years", "10+ years"];
const SKILL_CHIPS = [
  "Python", "JavaScript", "React", "Node.js", "Java", "SQL",
  "AWS", "Docker", "Figma", "TypeScript", "MongoDB", "PostgreSQL",
  "Django", "Flask", "Spring Boot", "Git", "REST APIs", "Kubernetes",
];

// ── UI COMPONENTS ──────────────────────────────────────

function Label({ children, required }) {
  return (
    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">
      {children}{required && <span className="text-indigo-400 ml-1">*</span>}
    </label>
  );
}

function TextInput({ label, placeholder, value, onChange, type = "text", required, error }) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-white/5 border px-4 py-3 rounded-xl text-white text-sm
                    placeholder-gray-600 outline-none transition-all duration-200
                    focus:bg-indigo-500/5
                    ${error ? "border-red-500/60 focus:border-red-400"
            : "border-white/10 focus:border-indigo-500"}`}
      />
      {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
    </div>
  );
}

function TextArea({ label, placeholder, value, onChange, rows = 4, required, error }) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-white/5 border px-4 py-3 rounded-xl text-white text-sm
                    placeholder-gray-600 outline-none resize-none transition-all duration-200
                    focus:bg-indigo-500/5
                    ${error ? "border-red-500/60 focus:border-red-400"
            : "border-white/10 focus:border-indigo-500"}`}
      />
      {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
    </div>
  );
}

function SelectInput({ label, value, onChange, options, required, error }) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full appearance-none bg-white/5 border px-4 py-3 rounded-xl
                      text-sm outline-none cursor-pointer transition-all duration-200
                      focus:bg-indigo-500/5
                      ${value ? "text-white" : "text-gray-600"}
                      ${error ? "border-red-500/60 focus:border-red-400"
              : "border-white/10 focus:border-indigo-500"}`}
        >
          <option value="" disabled className="bg-[#12172b] text-gray-500">Select...</option>
          {options.map((o) => (
            <option key={o} value={o} className="bg-[#12172b] text-white">{o}</option>
          ))}
        </select>
        <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none text-xs" />
      </div>
      {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
    </div>
  );
}

function Section({ icon: Icon, color, title, subtitle, children }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden mb-5">
      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 bg-white/[0.02]">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm ${color}`}>
          <Icon />
        </div>
        <div>
          <p className="font-semibold text-white text-[15px]">{title}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

// ── MAIN ────────────────────────────────────────────────

export default function PostJob() {
  const navigate = useNavigate();

  const [recruiter, setRecruiter] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});
  const [skillInput, setSkillInput] = useState("");

  const [form, setForm] = useState({
    title: "",
    jobType: "",
    workMode: "",
    experience: "",
    openings: "1",
    location: "",
    salaryMin: "",
    salaryMax: "",
    deadline: "",
    description: "",
    skills: [],
  });

  useEffect(() => {
    getRecruiterProfile().then(setRecruiter).catch(console.log);
  }, []);

  const set = (key) => (val) => {
    setForm((p) => ({ ...p, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: "" }));
  };

  const addSkill = (sk) => {
    const t = sk.trim();
    if (!t || form.skills.includes(t)) {
      setSkillInput("");
      return;
    }
    setForm((p) => ({ ...p, skills: [...p.skills, t] }));
    setSkillInput("");
  };

  const removeSkill = (sk) =>
    setForm((p) => ({ ...p, skills: p.skills.filter((s) => s !== sk) }));

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Job title is required";
    if (!form.jobType) e.jobType = "Please select job type";
    if (!form.experience) e.experience = "Please select experience level";
    if (!form.location.trim()) e.location = "Location is required";
    if (!form.description.trim()) e.description = "Job description is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setSubmitting(true);
    try {
      await addJob({
        title: form.title,
        job_type: form.jobType,
        work_mode: form.workMode,
        experience_required: form.experience,
        openings: parseInt(form.openings) || 1,
        location: form.location,
        salary_min: form.salaryMin,
        salary_max: form.salaryMax,
        deadline: form.deadline,
        description: form.description,
        skills_required: form.skills.join(", "),
      });

      setDone(true);
    } catch (err) {
      console.log(err);
      alert("Failed to post job");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="flex h-screen w-screen overflow-hidden">
        <RecruiterSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-5 text-center">
            <div className="w-24 h-24 rounded-full bg-emerald-500/15 border-2 border-emerald-500/30 flex items-center justify-center">
              <FaCheckCircle className="text-emerald-400 text-4xl" />
            </div>
            <h2 className="text-2xl font-bold text-white">Job Posted Successfully!</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden">

      <div className="flex-shrink-0 h-screen sticky top-0">
        <RecruiterSidebar />
      </div>

      <div className="flex-1 h-screen overflow-y-auto">
        <div className="p-8">

          <RecruiterTopbar recruiter={recruiter} />

          <div className="flex items-start justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-white">Post a New Job</h1>
              <p className="text-sm text-gray-400 mt-1">
                Fill in the details below to publish your listing
              </p>
            </div>
          </div>

          <Section icon={FaBriefcase} color="bg-indigo-500/20 text-indigo-400" title="Basic Information" subtitle="Define the role and what you're looking for">
            <div className="space-y-4">
              <TextInput label="Job Title" required placeholder="e.g. Senior React Developer" value={form.title} onChange={set("title")} error={errors.title} />
              <div className="grid grid-cols-2 gap-4">
                <SelectInput label="Job Type" required value={form.jobType} onChange={set("jobType")} options={JOB_TYPES} error={errors.jobType} />
                <SelectInput label="Work Mode" value={form.workMode} onChange={set("workMode")} options={WORK_MODES} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <SelectInput label="Experience Required" required value={form.experience} onChange={set("experience")} options={EXP_LEVELS} error={errors.experience} />
                <TextInput label="Number of Openings" placeholder="e.g. 3" type="number" value={form.openings} onChange={set("openings")} />
              </div>
            </div>
          </Section>

          <Section icon={FaMapMarkerAlt} color="bg-emerald-500/20 text-emerald-400" title="Location & Compensation" subtitle="Where is the role based and what does it pay?">
            <div className="space-y-4">
              <TextInput label="Location" required placeholder="e.g. Chennai or Remote" value={form.location} onChange={set("location")} error={errors.location} />
              <div className="grid grid-cols-2 gap-4">
                <TextInput label="Salary Min (₹ LPA)" placeholder="e.g. 8" type="number" value={form.salaryMin} onChange={set("salaryMin")} />
                <TextInput label="Salary Max (₹ LPA)" placeholder="e.g. 15" type="number" value={form.salaryMax} onChange={set("salaryMax")} />
              </div>
              <TextInput label="Application Deadline" type="date" value={form.deadline} onChange={set("deadline")} />
            </div>
          </Section>

          <Section icon={FaFileAlt} color="bg-amber-500/20 text-amber-400" title="Job Description" subtitle="Help candidates understand the role clearly">
            <TextArea
              label="Job Description"
              required
              rows={6}
              placeholder="Describe the role, expectations, company culture..."
              value={form.description}
              onChange={set("description")}
              error={errors.description}
            />
          </Section>

          <Section icon={FaTags} color="bg-purple-500/20 text-purple-400" title="Required Skills" subtitle="Add skills candidates must have">
            {form.skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4 p-3 bg-white/[0.03] rounded-xl border border-white/[0.06]">
                {form.skills.map((sk) => (
                  <span key={sk} className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {sk}
                    <button onClick={() => removeSkill(sk)}>×</button>
                  </span>
                ))}
              </div>
            )}

            <div className="flex gap-2 mb-5">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === ",") {
                    e.preventDefault();
                    addSkill(skillInput);
                  }
                }}
                placeholder="Type skill and press Enter..."
                className="flex-1 bg-white/5 border border-white/10 px-4 py-3 rounded-xl text-white text-sm placeholder-gray-600 outline-none"
              />
              <button onClick={() => addSkill(skillInput)} className="px-5 py-3 rounded-xl bg-indigo-500/20 text-indigo-300">
                + Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {SKILL_CHIPS.filter((s) => !form.skills.includes(s)).map((sk) => (
                <button key={sk} onClick={() => addSkill(sk)} className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400">
                  + {sk}
                </button>
              ))}
            </div>
          </Section>

          <div className="flex justify-end mt-6 mb-8">
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="px-8 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold flex items-center gap-2"
            >
              {submitting ? <><FaSpinner className="animate-spin" /> Posting...</> : <><FaBriefcase /> Post Job</>}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}