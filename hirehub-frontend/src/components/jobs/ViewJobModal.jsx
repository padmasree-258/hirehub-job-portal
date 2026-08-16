export default function ViewJobModal({ job, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="w-[780px] max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl border border-white/10 shadow-2xl text-white p-8">

        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold">{job.title}</h1>
            <p className="text-gray-400 mt-1">{job.location}</p>
          </div>

          <span className="px-4 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
            {job.status}
          </span>
        </div>

        {/* Info Grid */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">Salary</p>
            <h3 className="text-lg font-semibold text-indigo-300">{job.salary}</h3>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">Job Type</p>
            <h3 className="text-lg font-semibold text-indigo-300">{job.job_type}</h3>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">Experience</p>
            <h3 className="text-lg font-semibold text-indigo-300">{job.experience_level}</h3>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">Applicants</p>
            <h3 className="text-lg font-semibold text-indigo-300">{job.applicants}</h3>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">Featured</p>
            <h3 className="text-lg font-semibold text-indigo-300">
              {job.is_featured ? "Yes" : "No"}
            </h3>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">Recruitment Status</p>
            <h3 className="text-lg font-semibold text-indigo-300">
              {job.status}
            </h3>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Skills Required</h2>

          <div className="flex flex-wrap gap-3">
            {job.skills?.split(",").map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-indigo-500/20 text-indigo-300 rounded-full text-sm"
              >
                {skill.trim()}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Job Description</h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-gray-300 leading-7">
            {job.description}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-xl font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}