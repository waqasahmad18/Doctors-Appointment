import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../utils/api";
import { showSuccess, showError } from "../../utils/appToast";
import "./MyAppointments.css";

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
  const time = `${hours}:${minutes}:${seconds}${ampm}`;
  return { date: `${day}-${month}-${year}`, time };
};

const displayStatus = (status) => {
  if (status === "cancelled") return "cancel";
  if (status === "confirmed") return "completed";
  return status;
};

const MyAppointments = () => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApt, setSelectedApt] = useState(null);

  const loadAppointments = async () => {
    try {
      const data = await apiRequest("/api/appointments/my");
      setAppointments(data.appointments || []);
    } catch (err) {
      showError(err.message || "Failed to load appointments", "apt-load-error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleCancel = async (appointmentId) => {
    try {
      await apiRequest(`/api/appointments/${appointmentId}/cancel`, {
        method: "PUT",
      });
      showSuccess("Appointment cancelled", "apt-cancel");
      loadAppointments();
    } catch (err) {
      showError(err.message || "Cancel failed", "apt-cancel-error");
    }
  };

  if (loading) {
    return (
      <div className="container my-appointments-page mt-4 mb-5">
        <p>Loading appointments...</p>
      </div>
    );
  }

  return (
    <div className="container my-appointments-page mt-4 mb-5">
      <h2 className="appointments-page-title">My All Appointments</h2>

      {appointments.length === 0 ? (
        <div className="appointments-empty">
          <p className="text-muted">No appointments yet.</p>
          <button
            type="button"
            className="btn btn-primary mt-3"
            onClick={() => navigate("/doctors")}
          >
            Book Appointment
          </button>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table appointments-table">
            <thead>
              <tr>
                <th>SNO</th>
                <th>Booking Date</th>
                <th>FEES</th>
                <th>Status</th>
                <th>Details</th>
                <th>Update Booking</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((apt, index) => {
                const { date, time } = formatBookingDate(apt.dateTime);
                const status = displayStatus(apt.status);
                const canCancel = apt.status === "pending";

                return (
                  <tr key={apt._id}>
                    <td>{index + 1}</td>
                    <td>
                      <span className="booking-date-cell">{date}</span>
                      <br />
                      <span className="booking-time-cell">{time}</span>
                    </td>
                    <td>{apt.doctor?.fee ?? "-"}</td>
                    <td>{status}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-link details-link p-0"
                        onClick={() => setSelectedApt(apt)}
                      >
                        details
                      </button>
                    </td>
                    <td>
                      {canCancel ? (
                        <button
                          type="button"
                          className="btn btn-cancel-booking"
                          onClick={() => handleCancel(apt._id)}
                        >
                          Cancel
                        </button>
                      ) : (
                        <span className="na-text">NA</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {selectedApt && (
        <div className="editModal modal d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Appointment Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setSelectedApt(null)}
                />
              </div>
              <div className="modal-body appointment-details-body">
                <p>
                  <strong>Doctor:</strong> {selectedApt.doctor?.name}
                </p>
                <p>
                  <strong>Speciality:</strong> {selectedApt.doctor?.speciality}
                </p>
                <p>
                  <strong>Booking Date:</strong>{" "}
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
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedApt(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
