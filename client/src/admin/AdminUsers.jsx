import { useCallback, useEffect, useState } from "react";
import { adminApiRequest } from "../utils/adminApi";
import { showError, showSuccess } from "../utils/appToast";
import "./AdminPages.css";

const defaultAvatar = () => (
  <div
    className="admin-user-img d-flex align-items-center justify-content-center"
    style={{ color: "#008080", fontSize: "1.25rem" }}
  >
    <i className="fa-solid fa-user" aria-hidden="true" />
  </div>
);

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = useCallback(async () => {
    try {
      const data = await adminApiRequest("/api/admin/users");
      setUsers(data.users || []);
    } catch (err) {
      showError(err.message || "Failed to load users");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleRemove = async (id, name) => {
    if (!window.confirm(`Remove user "${name}"? Their appointments will also be deleted.`)) {
      return;
    }

    try {
      await adminApiRequest(`/api/admin/users/${id}`, { method: "DELETE" });
      showSuccess("User removed");
      loadUsers();
    } catch (err) {
      showError(err.message || "Remove failed");
    }
  };

  return (
    <>
      <h1 className="admin-section-title">USERS</h1>
      <div className="admin-table-wrap">
        {loading ? (
          <p className="admin-empty">Loading...</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>SNO</th>
                <th>Image</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="admin-empty">
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>
                      {user.pic ? (
                        <img
                          src={user.pic}
                          alt={user.name}
                          className="admin-user-img"
                        />
                      ) : (
                        defaultAvatar()
                      )}
                    </td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone || "—"}</td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn admin-btn-danger"
                        onClick={() => handleRemove(user._id, user.name)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default AdminUsers;
