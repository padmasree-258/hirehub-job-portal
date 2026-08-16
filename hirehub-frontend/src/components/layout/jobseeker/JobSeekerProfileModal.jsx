export default function JobSeekerProfileModal({ user, onClose }) {
  return (
    <div className="absolute right-6 top-20 w-64 bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-lg">

      <div className="mb-3">
        <p className="text-white font-semibold">
          {user?.name || "User"}
        </p>
        <p className="text-gray-400 text-sm">
          {user?.email || "user@email.com"}
        </p>
      </div>

      <hr className="border-white/10 mb-3" />

      <div className="space-y-2">
        <p className="text-white hover:text-blue-400 cursor-pointer">
          View Profile
        </p>
        <p className="text-white hover:text-blue-400 cursor-pointer">
          Settings
        </p>
        <p className="text-red-400 cursor-pointer" onClick={onClose}>
          Logout
        </p>
      </div>
    </div>
  );
}