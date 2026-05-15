import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { adminApiRequest } from "../utils/adminApi";

const AdminDashboard = () => {
  const { admin } = useOutletContext();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDoctors: 0,
    totalEarnings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await adminApiRequest("/api/admin/dashboard");
        setStats(data.stats);
      } catch {
        setStats({ totalUsers: 0, totalDoctors: 0, totalEarnings: 0 });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <>
      <header className="admin-page-header">
        <h1>DASHBOARD</h1>
        <p className="admin-subtitle">Doctor Appointment App</p>
        <p className="admin-welcome">
          Welcome <span>Admin</span>
          {" || "}
          Email : <span>{admin?.email}</span>
        </p>
      </header>

      <div className="admin-stats">
        <div className="admin-stat-card users">
          <span className="stat-value">{loading ? "—" : stats.totalUsers}</span>
          <span className="stat-label">Total Users</span>
        </div>
        <div className="admin-stat-card doctors">
          <span className="stat-value">{loading ? "—" : stats.totalDoctors}</span>
          <span className="stat-label">Total Doctors</span>
        </div>
        <div className="admin-stat-card earnings">
          <span className="stat-value">
            {loading ? "—" : stats.totalEarnings}
          </span>
          <span className="stat-label">Total Earnings</span>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
