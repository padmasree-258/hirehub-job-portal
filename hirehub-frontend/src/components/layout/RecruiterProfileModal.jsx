import { FaTimes, FaBuilding, FaEnvelope, FaPhone } from "react-icons/fa";

export default function RecruiterProfileModal({ recruiter, onClose }) {
  return (
    <>
      {/* BACKDROP */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
      />

      {/* MODAL */}
      <div className="fixed top-24 right-6 w-96 bg-slate-900 border border-indigo-400/30 rounded-3xl shadow-2xl p-6 z-50">

        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <FaTimes />
        </button>

        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl font-bold text-white">
            {recruiter?.name
              ? recruiter.name.charAt(0).toUpperCase()
              : "R"}
          </div>

          <h2 className="text-xl font-bold text-white mt-4">
            {recruiter?.name || "Recruiter"}
          </h2>

          <p className="text-gray-400 text-sm">
            {recruiter?.designation || "Recruiter"}
          </p>
        </div>

        {/* DETAILS */}
        <div className="space-y-4 text-sm">

          {/* COMPANY */}
          <div className="flex items-center gap-3 text-gray-300">
            <FaBuilding className="text-indigo-400" />
            <span>
              {recruiter?.company_name || "Company Not Added"}
            </span>
          </div>

          {/* EMAIL */}
          <div className="flex items-center gap-3 text-gray-300">
            <FaEnvelope className="text-indigo-400" />
            <span>{recruiter?.email || "No Email"}</span>
          </div>

          {/* PHONE */}
          <div className="flex items-center gap-3 text-gray-300">
            <FaPhone className="text-indigo-400" />
            <span>{recruiter?.phone || "No Contact Number"}</span>
          </div>
        </div>
      </div>
    </>
  );
}