const TABS = ["All", "Viewed", "Shortlisted", "Rejected"];

export default function FilterBar({ filter, setFilter }) {
  return (
    <div className="flex gap-2 mt-4">

      {TABS.map((tab) => (
        <button
          key={tab}
          onClick={() => setFilter(tab)}
          className={`px-3 py-1 rounded-full text-sm border transition
            ${
              filter === tab
                ? "bg-indigo-500 text-white border-indigo-500"
                : "text-gray-400 border-gray-600"
            }`}
        >
          {tab}
        </button>
      ))}

    </div>
  );
}