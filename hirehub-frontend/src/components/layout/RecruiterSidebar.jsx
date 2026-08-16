import { useState } from "react";
import {
  FaTachometerAlt,
  FaBriefcase,
  FaPlusCircle,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";

export default function RecruiterSidebar() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const closeSidebar = () => setSidebarOpen(false);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-gray-300 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <>
      {/* ✅ MOBILE TOPBAR */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-slate-950 border-b border-white/10 flex items-center justify-between px-4 py-3">
        <h1 className="text-lg font-bold text-white">HireHub</h1>

        <button
          onClick={() => setSidebarOpen(true)}
          className="text-white text-2xl"
        >
          <FaBars />
        </button>
      </div>

      {/* ✅ OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* ✅ SIDEBAR */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-64
          bg-slate-900 border-r border-white/10
          flex flex-col justify-between
          transform transition-transform duration-300

          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}

          lg:translate-x-0 lg:static
        `}
      >
        {/* TOP */}
        <div>
          {/* HEADER */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
            <h1 className="text-xl font-bold text-white">HireHub</h1>

            {/* CLOSE BUTTON (MOBILE) */}
            <button
              className="lg:hidden text-xl"
              onClick={closeSidebar}
            >
              <FaTimes />
            </button>
          </div>

          {/* NAV */}
          <nav className="p-4 space-y-2">
            <NavLink
              to="/recruiter/dashboard"
              className={linkClass}
              onClick={closeSidebar}
            >
              <FaTachometerAlt />
              Dashboard
            </NavLink>

            <NavLink
              to="/recruiter/jobs"
              className={linkClass}
              onClick={closeSidebar}
            >
              <FaBriefcase />
              Manage Jobs
            </NavLink>

            <NavLink
              to="/recruiter/post-job"
              className={linkClass}
              onClick={closeSidebar}
            >
              <FaPlusCircle />
              Post Job
            </NavLink>

            <NavLink
              to="/recruiter/settings"
              className={linkClass}
              onClick={closeSidebar}
            >
              <FaCog />
              Settings
            </NavLink>
          </nav>
        </div>

        {/* LOGOUT */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl
                       bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}