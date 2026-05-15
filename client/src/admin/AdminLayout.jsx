import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";
import "./AdminLayout.css";

const AdminLayout = () => {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h2 className="admin-sidebar-title">Admin panel</h2>
        <nav className="admin-nav">
          <NavLink
            to="/home"
            end
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/admin/users"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            USERS
          </NavLink>
          <NavLink
            to="/admin/doctors"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            DOCTORS
          </NavLink>
          <NavLink
            to="/admin/appointments"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            APPOINTEMNTS
          </NavLink>
          <NavLink
            to="/admin/messages"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            MESSAGES
          </NavLink>
          <button type="button" className="admin-logout-btn" onClick={handleLogout}>
            LOGOUT
          </button>
        </nav>
      </aside>

      <main className="admin-main">
        <Outlet context={{ admin }} />
      </main>
    </div>
  );
};

export default AdminLayout;
