import React from "react";
import { useNavigate } from "react-router-dom";
import "./Facility.css";
import FacilityData from "./FacilityData.json";

const Facility = () => {
  const navigate = useNavigate();

  return (
    <section id="facilities" className="facility-section">
      <h1 className="facilityHeading">Facilities</h1>
      <div className="facility-container">
        {FacilityData.map((item, i) => (
          <div
            key={i}
            className="facility-card"
            role="button"
            tabIndex={0}
            onClick={() => navigate("/doctors")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                navigate("/doctors");
              }
            }}
          >
            <i className={item.icon} aria-hidden="true"></i>
            <h5 className="card-title">{item.title}</h5>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Facility;
