
import { useEffect, useState } from "react";
import RecruiterSidebar from "../../components/layout/RecruiterSidebar";
import RecruiterTopbar from "../../components/layout/RecruiterTopbar";
import { getRecruiterProfile } from "../../services/recruiterApi";
import { Pencil, Save, X } from "lucide-react";

export default function RecruiterSettings() {
  const [loading, setLoading] = useState(true);

  const [savedProfile, setSavedProfile] = useState(null);

  const [personal, setPersonal] = useState({
    fullName: "",
    phone: "",
    email: "",
    designation: "",
  });

  const [company, setCompany] = useState({
    companyName: "",
    location: "",
    website: "",
  });

  const [editingPersonal, setEditingPersonal] = useState(false);
  const [editingCompany, setEditingCompany] = useState(false);

  const loadProfile = async () => {
    try {
      const data = await getRecruiterProfile();

      const mapped = {
        personal: {
          fullName: data?.name || "",
          phone: data?.phone || "",
          email: data?.email || "",
          designation: data?.designation || "",
        },
        company: {
          companyName: data?.company_name || "",
          location: data?.company_location || "",
          website: data?.company_website || "",
        },
      };

      setSavedProfile(mapped);
      setPersonal(mapped.personal);
      setCompany(mapped.company);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const saveProfile = async (section) => {
    try {
      const payload = {
        name: personal.fullName,
        phone: personal.phone,
        email: personal.email,
        designation: personal.designation,
        company_name: company.companyName,
        company_location: company.location,
        company_website: company.website,
      };

      await fetch("http://127.0.0.1:5000/recruiter/profile/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const updatedProfile = {
        personal: { ...personal },
        company: { ...company },
      };

      setSavedProfile(updatedProfile);

      if (section === "personal") setEditingPersonal(false);
      if (section === "company") setEditingCompany(false);

      alert("Saved successfully ✅");
    } catch (err) {
      console.log(err);
      alert("Save failed ❌");
    }
  };

  const cancelChanges = (section) => {
    if (!savedProfile) return;

    if (section === "personal") {
      setPersonal(savedProfile.personal);
      setEditingPersonal(false);
    }

    if (section === "company") {
      setCompany(savedProfile.company);
      setEditingCompany(false);
    }
  };

  const Input = ({ label, value, onChange, editable, type = "text" }) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-400">{label}</label>

      <input
        type={type}
        value={value}
        disabled={!editable}
        autoFocus={editable}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full p-3 rounded-lg text-white outline-none transition-all duration-300
          ${
            editable
              ? "bg-indigo-500/10 border-2 border-indigo-400 ring-2 ring-indigo-300/40 shadow-[0_0_12px_rgba(99,102,241,0.4)] cursor-text"
              : "bg-white/5 border border-white/10 cursor-not-allowed"
          }`}
      />
    </div>
  );

  if (loading) {
    return (
      <div className="flex h-screen overflow-hidden">
        <RecruiterSidebar />
        <div className="flex-1 flex items-center justify-center text-gray-400">
          Loading profile...
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">

      <div className="flex-shrink-0 h-screen sticky top-0">
        <RecruiterSidebar />
      </div>

      <div className="flex-1 h-screen overflow-y-auto">
        <div className="p-10">

          <RecruiterTopbar
            recruiter={{
              name: personal.fullName,
              designation: personal.designation,
              companyName: company.companyName,
            }}
          />

          <h1 className="text-2xl font-bold mb-8 text-white">Settings</h1>

          {/* PERSONAL */}
          <div className="bg-[#3B82F6]/20 backdrop-blur-sm border border-blue-300/30 p-6 rounded-xl mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-white">Personal Information</h2>

              {!editingPersonal && (
                <button
                  onClick={() => setEditingPersonal(true)}
                  className="p-2 bg-indigo-500/20 hover:bg-indigo-500/30 rounded-lg transition"
                >
                  <Pencil size={18} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input label="Full Name" value={personal.fullName} editable={editingPersonal}
                onChange={(v) => setPersonal({ ...personal, fullName: v })} />

              <Input label="Phone" value={personal.phone} editable={editingPersonal}
                onChange={(v) => setPersonal({ ...personal, phone: v })} />

              <Input label="Email" value={personal.email} editable={editingPersonal}
                onChange={(v) => setPersonal({ ...personal, email: v })} />

              <Input label="Designation" value={personal.designation} editable={editingPersonal}
                onChange={(v) => setPersonal({ ...personal, designation: v })} />
            </div>

            {editingPersonal && (
              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => cancelChanges("personal")}
                  className="px-5 py-2 bg-white/10 rounded-lg flex items-center gap-2 hover:bg-white/20"
                >
                  <X size={16} /> Cancel
                </button>

                <button
                  onClick={() => saveProfile("personal")}
                  className="px-5 py-2 bg-indigo-500 rounded-lg flex items-center gap-2 hover:bg-indigo-600"
                >
                  <Save size={16} /> Save
                </button>
              </div>
            )}
          </div>

          {/* COMPANY */}
          <div className="bg-[#3B82F6]/20 backdrop-blur-sm border border-blue-300/30 p-6 rounded-xl mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-white">Company Information</h2>

              {!editingCompany && (
                <button
                  onClick={() => setEditingCompany(true)}
                  className="p-2 bg-indigo-500/20 hover:bg-indigo-500/30 rounded-lg transition"
                >
                  <Pencil size={18} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input label="Company Name" value={company.companyName} editable={editingCompany}
                onChange={(v) => setCompany({ ...company, companyName: v })} />

              <Input label="Location" value={company.location} editable={editingCompany}
                onChange={(v) => setCompany({ ...company, location: v })} />

              <Input label="Website" value={company.website} editable={editingCompany}
                onChange={(v) => setCompany({ ...company, website: v })} />
            </div>

            {editingCompany && (
              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => cancelChanges("company")}
                  className="px-5 py-2 bg-white/10 rounded-lg flex items-center gap-2 hover:bg-white/20"
                >
                  <X size={16} /> Cancel
                </button>

                <button
                  onClick={() => saveProfile("company")}
                  className="px-5 py-2 bg-indigo-500 rounded-lg flex items-center gap-2 hover:bg-indigo-600"
                >
                  <Save size={16} /> Save
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

