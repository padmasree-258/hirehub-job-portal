export default function ApplicantCard({
  applicant,
  onView,
  onShortlist,
  onReject
}) {
  return (
    <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">

      <h3 className="text-white">{applicant.name}</h3>

      <div className="flex gap-2 mt-3">

        <button onClick={onView} className="text-blue-400">
          View Profile
        </button>

        <button onClick={onShortlist} className="text-green-400">
          Shortlist
        </button>

        <button onClick={onReject} className="text-red-400">
          Reject
        </button>

      </div>

    </div>
  );
}