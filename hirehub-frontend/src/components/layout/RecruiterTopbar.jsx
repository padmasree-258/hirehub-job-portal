import { useState } from "react";
import RecruiterProfileModal from "./RecruiterProfileModal";

export default function RecruiterTopbar({ recruiter }) {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 mb-8 sm:mb-10 relative w-full">

      {/* LEFT TEXT */}
      <div className="w-full min-w-0">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight break-words">
  Welcome back,{" "}
  {recruiter?.name || "Recruiter"}
</h2>

        <p className="text-sm sm:text-base text-gray-400 mt-2">
          Manage hiring smarter with HireHub
        </p>
      </div>

      {/* RIGHT ACTIONS */}
      <div className="flex justify-start lg:justify-end w-full lg:w-auto">

        {/* PROFILE BUTTON */}
        <div
          onClick={() => setShowProfile(true)}
          className="flex items-center gap-3 bg-white/5 border border-indigo-400/40 backdrop-blur-md px-3 sm:px-4 py-2 rounded-2xl cursor-pointer hover:bg-white/10 transition w-auto max-w-full"
        >

          {/* PROFILE AVATAR */}
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-indigo-500 flex items-center justify-center text-base sm:text-lg font-bold text-white shrink-0">
            {recruiter?.name
              ? recruiter.name.charAt(0).toUpperCase()
              : "R"}
          </div>

          {/* PROFILE DETAILS */}
          <div className="text-left hidden sm:block min-w-0">
            <h4 className="text-sm font-semibold text-white truncate max-w-[140px] md:max-w-[180px]">
              {recruiter?.name || "Recruiter"}
            </h4>

            <p className="text-xs text-gray-400 truncate max-w-[140px] md:max-w-[180px]">
              {recruiter?.designation || "Hiring Professional"}
            </p>
          </div>
        </div>
      </div>

      {/* PROFILE MODAL */}
      {showProfile && (
        <RecruiterProfileModal
          recruiter={recruiter}
          onClose={() => setShowProfile(false)}
        />
      )}
    </div>
  );
}