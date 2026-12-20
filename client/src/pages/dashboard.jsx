
import { useState, useEffect } from "react";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get("/applications");
        setApplications(response.data.applications);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Total Applications",
      count: applications.length,
      icon: "▤",
      color: "purple",
    },
    {
      title: "Applied",
      count: applications.filter((app) => app.status === "Applied").length,
      icon: "◷",
      color: "blue",
    },
    {
      title: "Interviews",
      count: applications.filter((app) => app.status === "Interview").length,
      icon: "▣",
      color: "orange",
    },
    {
      title: "Selected",
      count: applications.filter((app) => app.status === "Selected").length,
      icon: "✓",
      color: "green",
    },
    {
      title: "Rejected",
      count: applications.filter((app) => app.status === "Rejected").length,
      icon: "×",
      color: "red",
    },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back, {user?.name || "User"}! Here's your job search progress.</p>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="stats-heading">
        <h2>Application Statistics</h2>
        <p>Track your application progress at a glance.</p>
      </div>

      {loadingStats ? (
        <p className="loading-text">Loading statistics...</p>
      ) : (
        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.title}>
              <div className="stat-card-top">
                <p>{stat.title}</p>
                <div className={`stat-icon ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>

              <h3>{stat.count}</h3>
              <span className="stat-description">
                Applications
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="dashboard-info-card">
        <div>
          <h2>Keep moving forward!</h2>
          <p>
            Every application is a step closer to your next opportunity.
            Keep your job search organized with CareerTrack.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/applications")}
        >
          View Applications →
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
