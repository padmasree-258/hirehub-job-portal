
import { useEffect, useState } from "react";
import { Pencil, Save, X } from "lucide-react";

const API = "http://127.0.0.1:5000";

const authHeaders = () => ({
  
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

// INPUT COMPONENT OUTSIDE (UNCHANGED)
const Input = ({ label, value, onChange, editable }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-400">{label}</label>

    <input
      value={value || ""}
      disabled={!editable}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full p-3 rounded-lg text-white outline-none transition-all duration-300
        ${
          editable
            ? "bg-indigo-500/10 border-2 border-indigo-400 ring-2 ring-indigo-300/40 shadow-[0_0_12px_rgba(99,102,241,0.25)]"
            : "bg-white/5 border border-white/10 cursor-not-allowed"
        }`}
    />
  </div>
);

// HEADER (UNCHANGED)
const SectionHeader = ({ title, editing, onEdit, onCancel, onSave }) => (
  <div className="flex justify-between items-center mb-4">
    <h2 className="text-lg font-semibold">{title}</h2>

    {!editing ? (
      <button
        onClick={onEdit}
        className="p-2 bg-sky-500/20 hover:bg-sky-500/30 rounded-lg transition"
      >
        <Pencil size={18} />
      </button>
    ) : (
      <div className="flex gap-2">
        <button
          onClick={onCancel}
          className="px-4 py-2 bg-gray-700 rounded-lg flex items-center gap-2"
        >
          <X size={16} /> Cancel
        </button>

        <button
          onClick={onSave}
          className="px-4 py-2 bg-sky-500 rounded-lg flex items-center gap-2 hover:bg-sky-600"
        >
          <Save size={16} /> Save
        </button>
      </div>
    )}
  </div>
);

export default function UserSettings() {
  const [loading, setLoading] = useState(true);
  const [savedProfile, setSavedProfile] = useState(null);

  const [personalEdit, setPersonalEdit] = useState(false);
  const [educationEdit, setEducationEdit] = useState(false);
  const [careerEdit, setCareerEdit] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
    bio: "",
    college: "",
    degree: "",
    experience: "",
    current_role: "",
    preferred_role: "",
    graduation_year: "",
    resume:""
  });

  const fetchProfile = async () => {
    try {
      const res = await fetch(`${API}/user/profile/me`, {
        headers: authHeaders(),
      });

      const data = await res.json();

      const mapped = {
        name: data.name || "",
        email: data.email || "",
        phone: data.phone || "",
        location: data.location || "",
        skills: data.skills || "",
        bio: data.bio || "",
        college: data.college || "",
        degree: data.degree || "",
        experience: data.experience || "",
        current_role: data.current_role || "",
        preferred_role: data.preferred_role || "",
        graduation_year: data.graduation_year || "",
        resume: data.resume || "",
      };

      setProfile(mapped);
      setSavedProfile(mapped);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const saveProfile = async (section) => {
  try {

    const formData = new FormData();

    Object.keys(profile).forEach((key) => {
      formData.append(key, profile[key]);
    });

    if (resumeFile) {
      formData.append("resume", resumeFile);
    }

    await fetch(`${API}/user/profile/update`, {
      method: "PUT",
      headers: authHeaders(),
      body: formData,
    });

    setSavedProfile({ ...profile });

    if (section === "personal") setPersonalEdit(false);
    if (section === "education") setEducationEdit(false);
    if (section === "career") setCareerEdit(false);

    alert("Profile updated ✅");

  } catch (err) {
    console.log(err);
    alert("Update failed ❌");
  }
};

  const cancelEdit = (section) => {
    if (!savedProfile) return;

    setProfile({ ...savedProfile });

    if (section === "personal") setPersonalEdit(false);
    if (section === "education") setEducationEdit(false);
    if (section === "career") setCareerEdit(false);
  };

  if (loading) {
    return <div className="p-10 text-gray-400">Loading profile...</div>;
  }

  return (
    <div className="p-10 text-white min-h-screen bg-[#0f172a]">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      {/* PERSONAL */}
      <div className="bg-sky-500/15 border border-sky-400/30 backdrop-blur-md rounded-xl p-6 mb-6">
        <SectionHeader
          title="Personal Information"
          editing={personalEdit}
          onEdit={() => setPersonalEdit(true)}
          onCancel={() => cancelEdit("personal")}
          onSave={() => saveProfile("personal")}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input label="Name" value={profile.name} editable={personalEdit}
            onChange={(v) => setProfile({ ...profile, name: v })} />
          <Input label="Email" value={profile.email} editable={personalEdit}
            onChange={(v) => setProfile({ ...profile, email: v })} />
          <Input label="Phone" value={profile.phone} editable={personalEdit}
            onChange={(v) => setProfile({ ...profile, phone: v })} />
          <Input label="Location" value={profile.location} editable={personalEdit}
            onChange={(v) => setProfile({ ...profile, location: v })} />
        </div>
      </div>

      {/* EDUCATION */}
      <div className="bg-sky-500/15 border border-sky-400/30 backdrop-blur-md rounded-xl p-6 mb-6">
        <SectionHeader
          title="Education Information"
          editing={educationEdit}
          onEdit={() => setEducationEdit(true)}
          onCancel={() => cancelEdit("education")}
          onSave={() => saveProfile("education")}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input label="College" value={profile.college} editable={educationEdit}
            onChange={(v) => setProfile({ ...profile, college: v })} />
          <Input label="Degree" value={profile.degree} editable={educationEdit}
            onChange={(v) => setProfile({ ...profile, degree: v })} />
          <Input label="Graduation Year" value={profile.graduation_year} editable={educationEdit}
            onChange={(v) => setProfile({ ...profile, graduation_year: v })} />
        </div>
      </div>

      {/* CAREER */}
      <div className="bg-sky-500/15 border border-sky-400/30 backdrop-blur-md rounded-xl p-6">
        <SectionHeader
          title="Career Information"
          editing={careerEdit}
          onEdit={() => setCareerEdit(true)}
          onCancel={() => cancelEdit("career")}
          onSave={() => saveProfile("career")}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input label="Skills" value={profile.skills} editable={careerEdit}
            onChange={(v) => setProfile({ ...profile, skills: v })} />
          <Input label="Bio" value={profile.bio} editable={careerEdit}
            onChange={(v) => setProfile({ ...profile, bio: v })} />
          <Input label="Experience" value={profile.experience} editable={careerEdit}
            onChange={(v) => setProfile({ ...profile, experience: v })} />
          <Input label="Current Role" value={profile.current_role} editable={careerEdit}
            onChange={(v) => setProfile({ ...profile, current_role: v })} />
          <Input label="Preferred Role" value={profile.preferred_role} editable={careerEdit}
            onChange={(v) => setProfile({ ...profile, preferred_role: v })} />


           

{/* RESUME UPLOAD */}
{/* RESUME UPLOAD */}
<div className="flex flex-col gap-2 col-span-2">
  <label className="text-xs text-gray-400">
    Resume Upload
  </label>

  {careerEdit ? (
    <label className="w-full border-2 border-dashed border-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 transition rounded-xl p-6 cursor-pointer flex flex-col items-center justify-center text-center">

      <div className="text-3xl mb-2">📄</div>

      <p className="text-white font-medium">
        {resumeFile
          ? resumeFile.name
          : "Choose Resume File"}
      </p>

      <p className="text-xs text-gray-400 mt-1">
        PDF, DOC, DOCX
      </p>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files[0];

          if (file) {
            setResumeFile(file);
          }
        }}
      />
    </label>
  ) : (
    <div className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-gray-300">
      {profile.resume || "No Resume Uploaded"}
    </div>
  )}
</div>
        </div>
      </div>
    </div>
  );
}

