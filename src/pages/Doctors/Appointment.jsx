import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { setHours, setMinutes } from "date-fns";
import { apiRequest } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { showSuccess, showError } from "../../utils/appToast";
import "./AllDoctors.css";

const Appointments = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [docInfo, setDocInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [selectedDateTime, setSelectedDateTime] = useState(new Date());

  useEffect(() => {
    const loadDoctor = async () => {
      try {
        const data = await apiRequest(`/api/doctors/${id}`);
        setDocInfo(data.doctor);
      } catch (err) {
        showError(err.message || "Doctor not found", "doctor-load-error");
      } finally {
        setLoading(false);
      }
    };
    loadDoctor();
  }, [id]);

  const handleBook = async () => {
    if (!user) {
      showError("Please login to book appointment", "login-required");
      navigate("/login");
      return;
    }

    setBooking(true);
    try {
      await apiRequest("/api/appointments", {
        method: "POST",
        body: JSON.stringify({
          doctorId: id,
          dateTime: selectedDateTime.toISOString(),
        }),
      });
      showSuccess("Appointment booked successfully", "book-success");
      navigate("/user/appointments");
    } catch (err) {
      showError(err.message || "Booking failed", "book-error");
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="container docinfo-container text-center mt-5">
        <p>Loading doctor...</p>
      </div>
    );
  }

  if (!docInfo) {
    return (
      <div className="container docinfo-container text-center mt-5">
        <p className="text-danger">Doctor not found</p>
        <button type="button" className="btn btn-primary mt-3" onClick={() => navigate("/doctors")}>
          Back to Doctors
        </button>
      </div>
    );
  }

  return (
    <div className="container docinfo-container">
      <div className="row m-3">
        <div className="col-md-3 d-flex flex-column justify-content-center align-items-center">
          <img
            src={docInfo.pic}
            alt={docInfo.name}
            height={200}
            width={200}
            style={{ objectFit: "cover", borderRadius: "8px" }}
            onError={(e) => {
              e.currentTarget.src = "/images/doctors/ahmed.jpg";
            }}
          />
          <h6 className="mt-2">{docInfo.name}</h6>
          <h6 className={docInfo.available ? "text-success" : "text-danger"}>
            {docInfo.available ? "Available" : "Not Available"}
          </h6>
        </div>

        <div className="col-md-8 d-flex flex-column justify-content-center">
          <h6>Experience: {docInfo.experience} Years</h6>
          <h6>About Doctor:</h6>
          <p>{docInfo.about}</p>
          <h5>Consultation Fee: Rs. {docInfo.fee}</h5>

          <div className="date-time mt-3">
            <h6>Select Your Booking Date &amp; Time:</h6>
            <DatePicker
              className="calender form-control"
              minDate={new Date()}
              selected={selectedDateTime}
              onChange={(date) => setSelectedDateTime(date)}
              showTimeSelect
              timeFormat="h:mm aa"
              timeIntervals={30}
              dateFormat="d-MMM-yyyy h:mm aa"
              timeCaption="Time"
              minTime={setHours(setMinutes(new Date(), 0), 9)}
              maxTime={setHours(setMinutes(new Date(), 0), 22)}
              disabled={!docInfo.available}
            />
            <p className="mt-2">
              Your Selected Booking:
              {selectedDateTime
                ? ` ${selectedDateTime.toLocaleString()}`
                : " Please select a date & time"}
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary w-50"
            disabled={!docInfo.available || booking}
            onClick={handleBook}
          >
            {booking
              ? "Booking..."
              : docInfo.available
                ? "Book Now"
                : "Doctor Not Available"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
