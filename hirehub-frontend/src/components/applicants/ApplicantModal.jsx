export default function ApplicantModal({ applicant, jobTitle, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center">

      <div className="bg-slate-900 w-[520px] p-6 rounded-2xl border border-slate-700">

        {/* HEADER */}
        <div className="flex items-center gap-3">

          <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white font-semibold">
            {applicant.name?.[0]}
          </div>

          <div>
            <h2 className="text-white text-xl font-semibold">
              {applicant.name}
            </h2>

            <p className="text-gray-400 text-sm">
              Applied for {jobTitle || "Job"}
            </p>
          </div>

        </div>

        {/* DETAILS */}
        <div className="mt-4 text-sm text-gray-300 space-y-2">
          <p>Email: {applicant.email}</p>
          <p>Phone: {applicant.phone}</p>
          <p>Location: {applicant.location}</p>
          <p>Experience: {applicant.experience}</p>
        </div>

        {/* SKILLS OVAL */}
        <div className="flex flex-wrap gap-2 mt-4">
          {applicant.skills?.map((skill, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="flex justify-between mt-6">

          <button className="text-green-400">Shortlist</button>
          <button className="text-red-400">Reject</button>

          <button onClick={onClose} className="text-gray-400">
            Close
          </button>

        </div>

      </div>

    </div>
  );
}