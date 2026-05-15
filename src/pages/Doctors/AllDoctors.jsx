import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { apiRequest } from "../../utils/api";
import "./AllDoctors.css";

const AllDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const data = await apiRequest("/api/doctors");
        setDoctors(data.doctors || []);
      } catch (err) {
        setError(err.message || "Failed to load doctors");
      } finally {
        setLoading(false);
      }
    };
    loadDoctors();
  }, []);

  if (loading) {
    return (
      <div className="container doc-container text-center mt-5">
        <p>Loading doctors...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container doc-container text-center mt-5">
        <p className="text-danger">{error}</p>
      </div>
    );
  }

  return (
    <div className="container doc-container">
      <h4 className="text-center text-success mt-3 px-2">
        Select a Doctor and book your appointment online now
      </h4>

      <div className="row justify-content-center g-3 pb-4">
        {doctors.map((d) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={d._id}>
            <div className="card h-100 p-2 crd-hover">
              <NavLink
                to={`/doctors/${d._id}`}
                className="text-decoration-none text-dark"
              >
                <img
                  src={d.pic}
                  alt={d.name}
                  className="card-img-top img-fluid doctor-card-img"
                  onError={(e) => {
                    e.currentTarget.src = "/images/doctors/ahmed.jpg";
                  }}
                />

                <div className="card-body text-center">
                  <h6>{d.name}</h6>
                  <p>{d.degree}</p>
                </div>

                <div className="card-footer text-center">
                  <p>{d.speciality}</p>
                  {!d.available && (
                    <small className="text-danger">Not Available</small>
                  )}
                </div>
              </NavLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllDoctors;
