import { useCallback, useEffect, useState } from "react";
import { adminApiRequest } from "../utils/adminApi";
import { showError, showSuccess } from "../utils/appToast";
import "./AdminPages.css";

const formatBookingDate = (dateStr) => {
  const d = new Date(dateStr);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, "0");
  const seconds = String(d.getSeconds()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return { date: `${day}-${month}-${year}`, time: `${hours}:${minutes}:${seconds}${ampm}` };
};

const displayStatus = (status) => {
  if (status === "cancelled") return "cancel";
  if (status === "confirmed") return "completed";
  return status;
};

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApt, setSelectedApt] = useState(null);

  const loadAppointments = useCallback(async () => {
    try {
      const data = await adminApiRequest("/api/admin/appointments");
      setAppointments(data.appointments || []);
    } catch (err) {
      showError(err.message || "Failed to load appointments");
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const updateStatus = async (id, status) => {
    try {
      await adminApiRequest(`/api/admin/appointments/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      showSuccess(
        status === "confirmed" ? "Appointment completed" : "Appointment cancelled"
      );
      loadAppointments();
    } catch (err) {
      showError(err.message || "Update failed");
    }
  };

  return (
    <>
      <h1 className="admin-section-title">APPOINTEMNTS</h1>
      <div className="admin-table-wrap">
        {loading ? (
          <p className="admin-empty">Loading...</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>SNO</th>
                <th>User</th>
                <th>Doctor</th>
                <th>Booking Date</th>
                <th>FEES</th>
                <th>Status</th>
                <th>Details</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan={8} className="admin-empty">
                    No appointments found
                  </td>
                </tr>
              ) : (
                appointments.map((apt, index) => {
                  const { date, time } = formatBookingDate(apt.dateTime);
                  const statusLabel = displayStatus(apt.status);
                  const isPending = apt.status === "pending";

                  return (
                    <tr key={apt._id}>
                      <td>{index + 1}</td>
                      <td>{apt.user?.name || "—"}</td>
                      <td>{apt.doctor?.name || "—"}</td>
                      <td>
                        {date}
                        <br />
                        <small>{time}</small>
                      </td>
                      <td>{apt.doctor?.fee ?? "—"}</td>
                      <td>
                        <span
                          className={`admin-status-badge ${statusLabel}`}
                        >
                          {statusLabel}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-btn admin-btn-primary"
                          style={{ padding: "6px 12px", fontSize: "0.85rem" }}
                          onClick={() => setSelectedApt(apt)}
                        >
                          details
                        </button>
                      </td>
                      <td>
                        {isPending ? (
                          <div className="admin-action-btns">
                            <button
                              type="button"
                              className="admin-btn admin-btn-success"
                              onClick={() => updateStatus(apt._id, "confirmed")}
                            >
                              Complete
                            </button>
                            <button
                              type="button"
                              className="admin-btn admin-btn-danger"
                              onClick={() => updateStatus(apt._id, "cancelled")}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <span style={{ color: "#888" }}>NA</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        )}
      </div>

      {selectedApt && (
        <div
          className="admin-modal-backdrop"
          role="presentation"
          onClick={() => setSelectedApt(null)}
        >
          <div
            className="admin-modal"
            role="dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="admin-modal-close"
              aria-label="Close"
              onClick={() => setSelectedApt(null)}
            >
              ×
            </button>
            <h3>Appointment Details</h3>
            <p>
              <strong>User:</strong> {selectedApt.user?.name} ({selectedApt.user?.email})
            </p>
            <p>
              <strong>Doctor:</strong> {selectedApt.doctor?.name} —{" "}
              {selectedApt.doctor?.speciality}
            </p>
            <p>
              <strong>Date:</strong>{" "}
              {formatBookingDate(selectedApt.dateTime).date}{" "}
              {formatBookingDate(selectedApt.dateTime).time}
            </p>
            <p>
              <strong>Fees:</strong> {selectedApt.doctor?.fee}
            </p>
            <p>
              <strong>Status:</strong> {displayStatus(selectedApt.status)}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminAppointments;
