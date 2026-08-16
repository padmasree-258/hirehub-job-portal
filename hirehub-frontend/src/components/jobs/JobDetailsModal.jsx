export default function JobDetailsModal({
  job,
  onClose,
  onApply,
  isApplied,
  applying,
}) {
  if (!job) return null;

  const skills = job.skills_required
    ? Array.isArray(job.skills_required)
      ? job.skills_required
      : job.skills_required.split(",").map(s => s.trim()).filter(Boolean)
    : [];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50">
      
      <div className="w-[780px] max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl border border-white/10 shadow-2xl text-white p-8">

        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              {job.title || job.job_title}
            </h1>
            <p className="text-gray-400 mt-1">{job.location}</p>
          </div>

          <span className="px-4 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-sm">
            {job.job_type}
          </span>
        </div>

        {/* Info Grid */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">

          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">Company</p>
            <h3 className="text-lg font-semibold text-indigo-300">
              {job.company_name || job.company}
            </h3>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">Experience</p>
            <h3 className="text-lg font-semibold text-indigo-300">
              {job.experience_required} yrs
            </h3>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">Salary</p>
            <h3 className="text-lg font-semibold text-indigo-300">
              {job.salary_range}
            </h3>
          </div>

        </div>

        {/* Skills */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Skills Required</h2>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-indigo-500/20 text-indigo-300 rounded-full text-sm"
              >
                {skill}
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
        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-xl font-medium"
          >
            Close
          </button>

          <button
            onClick={() => onApply(job.id || job.job_id)}
            disabled={isApplied || applying}
            className={`px-6 py-2 rounded-xl font-medium ${
              isApplied
                ? "bg-green-500/20 text-green-400"
                : "bg-indigo-500 hover:bg-indigo-600 text-white"
            }`}
          >
            {isApplied ? "Applied" : applying ? "Applying..." : "Apply Now"}
          </button>

        </div>

      </div>
    </div>
  );
}