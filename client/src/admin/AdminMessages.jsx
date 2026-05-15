import { useCallback, useEffect, useState } from "react";
import { adminApiRequest } from "../utils/adminApi";
import { showError, showSuccess } from "../utils/appToast";
import "./AdminPages.css";

const formatDate = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleString();
};

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMessages = useCallback(async () => {
    try {
      const data = await adminApiRequest("/api/admin/messages");
      setMessages(data.messages || []);
    } catch (err) {
      showError(err.message || "Failed to load messages");
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const handleRemove = async (id) => {
    if (!window.confirm("Delete this message?")) return;

    try {
      await adminApiRequest(`/api/admin/messages/${id}`, { method: "DELETE" });
      showSuccess("Message deleted");
      loadMessages();
    } catch (err) {
      showError(err.message || "Delete failed");
    }
  };

  return (
    <>
      <h1 className="admin-section-title">MESSAGES</h1>
      <div className="admin-table-wrap">
        {loading ? (
          <p className="admin-empty">Loading...</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>SNO</th>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {messages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="admin-empty">
                    No messages yet
                  </td>
                </tr>
              ) : (
                messages.map((msg, index) => (
                  <tr key={msg._id}>
                    <td>{index + 1}</td>
                    <td>{msg.name}</td>
                    <td>{msg.email}</td>
                    <td className="admin-message-text">{msg.message}</td>
                    <td>{formatDate(msg.createdAt)}</td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn admin-btn-danger"
                        onClick={() => handleRemove(msg._id)}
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

export default AdminMessages;
