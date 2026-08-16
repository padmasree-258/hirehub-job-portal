import { useState } from "react";
 // Reusable common modal
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaBell, FaSignOutAlt } from "react-icons/fa";

export default function JobSeekerTopbar({ user }) {
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center mb-10 relative">

      {/* LEFT SECTION */}
      <div>
        <h2 className="text-3xl font-bold text-white">
          Welcome back, {user?.name || "Job Seeker"}
        </h2>

        <p className="text-gray-400 mt-1">
          Discover opportunities and build your career with HireHub
        </p>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4">

        {/* NOTIFICATION ICON */}
        <button className="relative bg-white/5 border border-white/10 p-3 rounded-2xl hover:bg-white/10 transition">
          <FaBell className="text-gray-300 text-lg" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* PROFILE CARD */}
        <div
          onClick={() => setShowProfile(!showProfile)}
          className="flex items-center gap-3 bg-white/5 border border-indigo-400/40 backdrop-blur-md px-4 py-2 rounded-2xl cursor-pointer hover:bg-white/10 transition"
        >

          {/* PROFILE AVATAR */}
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-lg font-bold text-white">
            {user?.name ? (
              user.name.charAt(0).toUpperCase()
            ) : (
              <FaUserCircle className="text-2xl" />
            )}
          </div>

          {/* USER DETAILS */}
          <div className="text-left hidden md:block">
            <h4 className="text-sm font-semibold text-white">
              {user?.name || "Job Seeker"}
            </h4>

            <p className="text-xs text-gray-400">
              {user?.career_title || "Future Professional"}
            </p>
          </div>
        </div>

        {/* LOGOUT ICON */}
        <button
          onClick={handleLogout}
          className="bg-red-500/20 hover:bg-red-500/30 text-red-300 p-3 rounded-2xl transition"
        >
          <FaSignOutAlt className="text-lg" />
        </button>
      </div>

      {/* REUSABLE PROFILE MODAL */}
      {showProfile && (
        <ProfileModal
          user={user}
          role="jobseeker"
          onClose={() => setShowProfile(false)}
        />
      )}
    </div>
  );
}