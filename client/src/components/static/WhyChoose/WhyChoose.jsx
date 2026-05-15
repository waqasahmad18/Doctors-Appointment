import React from "react";
import "./WhyChoose.css";
import whyChooseData from "./whyChooseData";

const WhyChoose = () => {
  return (
    <>
      <h1 className="text-center mt-5">Why Choose Us?</h1>
      <div className="row why-container">
        {whyChooseData.map((item) => (
          <div className="col-md-3" key={item.id}>
            <i className={`${item.icon} why-icon`} aria-hidden="true"></i>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default WhyChoose;
