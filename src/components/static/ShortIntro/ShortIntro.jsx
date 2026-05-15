import React from "react";
import { useNavigate } from "react-router-dom";
import "./ShortIntro.css";

const HOSPITAL_IMAGE =
  "https://images.unsplash.com/photo-1580281658629-ab13fe304bec?auto=format&fit=crop&w=1200&q=80";

const ShortIntro = () => {
  const navigate = useNavigate();

  return (
    <div className="intro-container">
      <div className="row">
        <div className="col-md-6 img-container">
          <img
            src={HOSPITAL_IMAGE}
            alt="Hospital reception"
            className="health-image"
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80";
            }}
          />
        </div>
        <div className="col-md-5 info-container">
          <h1>TECHINFO YT</h1>
          <h6>A Super Specility Hospital</h6>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium
            dolorem dolorum dicta, ipsam earum repellendus unde omnis tenetur.
            Laudantium dolorum obcaecati suscipit velit
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium
            dolorem dolorum dicta, ipsam earum repellendus unde omnis tenetur.
            Laudantium dolorum obcaecati suscipit velit
          </p>
          <button
            type="button"
            className="btn btn-book-intro"
            onClick={() => navigate("/doctors")}
          >
            Book A Appointment Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShortIntro;
