import React from "react";
import "./PatientReviews.css";
import ReviewData from "./PatientReviews.json";

const PatientReviews = () => {
  return (
    <div className="review-container">
      <div className="heading-container">
        <p>Testimonial</p>
        <h1>What Our Patients</h1>
        <h1>Say About Us</h1>
      </div>
      <div className="row why-container">
        {ReviewData.map((item) => (
          <div className="col-md-3" key={item.id}>
            <img src={item.pic} alt="userpic" width="100px" />
            <p>
              {item.name}
              <br />
              {item.address}
            </p>
            <div className="d-flex flex-row">
              <h6 className="icon">
                <span className="fas fa-star active-star"></span>
                <span className="fas fa-star active-star"></span>
                <span className="fas fa-star active-star"></span>
                <span className="fas fa-star active-star"></span>
                <span className="fas fa-star-half-alt active-star"></span>
              </h6>
            </div>
            <h2>{item.commentTitle}</h2>
            <p>{item.commentDescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientReviews;
