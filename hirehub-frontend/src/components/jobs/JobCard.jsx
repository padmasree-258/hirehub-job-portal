import { FaEye, FaEdit, FaTimes, FaUsers } from "react-icons/fa";

export default function JobCard({
  job,
  isClosed,
  onView,
  onEdit,
  onClose,
  onApplicants
}) {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 
                    rounded-2xl p-6 flex justify-between items-center
                    hover:bg-white/10 transition shadow-lg">

      {/* LEFT */}
      <div>
        <h2 className="text-xl font-bold text-white">
          {job.title}
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          {job.location} • {job.experience_level}
        </p>

        <span className="text-xs text-indigo-300 mt-2 inline-block">
          Applicants: {job.applicants || 0}
        </span>
      </div>

      {/* RIGHT ACTIONS */}
      <div className="flex items-center gap-3">

        {/* VIEW APPLICANTS (MAIN) */}
        <button
          onClick={onApplicants}
          className="flex items-center gap-2 px-3 py-2 rounded-lg 
                     bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30"
        >
          <FaUsers /> Applicants
        </button>

        {/* 👁 VIEW JOB (FIXED) */}
        <button onClick={onView} className="text-sky-400 hover:text-sky-300">
          <FaEye />
        </button>

        {/* ✏ EDIT */}
        <button onClick={onEdit} className="text-amber-400 hover:text-amber-300">
          <FaEdit />
        </button>

        {/* ❌ CLOSE */}
        {!isClosed && (
          <button onClick={onClose} className="text-red-400 hover:text-red-300">
            <FaTimes />
          </button>
        )}

      </div>
    </div>
  );
}