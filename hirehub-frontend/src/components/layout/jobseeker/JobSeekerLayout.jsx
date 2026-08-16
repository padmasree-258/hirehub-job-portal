import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Activity,
  User,
  LogOut,
} from "lucide-react";

export default function JobSeekerLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { name: "Dashboard", icon: <LayoutDashboard size={16} />, path: "/user/dashboard" },
    { name: "Jobs", icon: <Briefcase size={16} />, path: "/user/jobs" },
    { name: "My Activity", icon: <Activity size={16} />, path: "/user/activity" }, // ✅ changed
    { name: "Profile", icon: <User size={16} />, path: "/user/profile" },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={styles.wrapper}>

      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>HireHub</div>

        <nav style={styles.nav}>
          {menu.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                ...styles.navItem,
                background:
                  location.pathname === item.path
                    ? "rgba(99,102,241,0.15)"
                    : "transparent",
                color:
                  location.pathname === item.path
                    ? "#a5b4fc"
                    : "#94a3b8",
              }}
            >
              {item.icon}
              <span style={{ marginLeft: "10px" }}>{item.name}</span>
            </button>
          ))}
        </nav>

        <button onClick={logout} style={styles.logout}>
          <LogOut size={16} />
          <span style={{ marginLeft: "10px" }}>Logout</span>
        </button>
      </aside>

      {/* MAIN AREA */}
      <div style={styles.main}>

        {/* TOP BAR */}
        <header style={styles.topbar}>
          <h2 style={{ color: "#fff", fontSize: "16px" }}>
            Job Seeker Portal
          </h2>
        </header>

        {/* PAGE CONTENT */}
        <div style={styles.content}>
          <Outlet />
        </div>

      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "#0b1220",
    color: "#fff",
    fontFamily: "sans-serif",
  },

  sidebar: {
    width: "250px",
    background: "#0f172a",
    borderRight: "1px solid rgba(255,255,255,0.06)",
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    position: "fixed",
    height: "100vh",
  },

  logo: {
    fontSize: "18px",
    fontWeight: "800",
    marginBottom: "30px",
    color: "#818cf8",
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    flex: 1,
  },

  navItem: {
    display: "flex",
    alignItems: "center",
    padding: "10px 12px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "transparent",
    color: "#94a3b8",
    fontSize: "13px",
    textAlign: "left",
  },

  logout: {
    display: "flex",
    alignItems: "center",
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "transparent",
    color: "#f87171",
    cursor: "pointer",
  },

  main: {
    marginLeft: "250px",
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  topbar: {
    height: "60px",
    display: "flex",
    alignItems: "center",
    padding: "0 20px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    background: "#0f172a",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },

  content: {
    padding: "20px",
  },
};