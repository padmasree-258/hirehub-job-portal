export default function RecentApplicants({ applicants }) {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
      <h3 className="text-xl font-semibold mb-5">Recent Applicants</h3>

      <div className="space-y-4">
        {applicants.slice(0,4).map((app, index) => (
          <div key={index} className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
            <div>
              <h4>{app.name}</h4>
              <p className="text-gray-400 text-sm">{app.status}</p>
            </div>
            <span className="text-indigo-300 text-sm">View</span>
          </div>
        ))}
      </div>
    </div>
  );
}