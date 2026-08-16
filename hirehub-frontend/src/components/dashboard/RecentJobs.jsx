export default function RecentJobs({ jobs }) {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
      <h3 className="text-xl font-semibold mb-5">Recent Job Openings</h3>

      <div className="space-y-4">
        {jobs.slice(0,3).map((job) => (
          <div key={job.job_id} className="bg-white/5 p-4 rounded-xl">
            <h4 className="font-semibold">{job.job_title}</h4>
            <p className="text-gray-400 text-sm mt-1">{job.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}