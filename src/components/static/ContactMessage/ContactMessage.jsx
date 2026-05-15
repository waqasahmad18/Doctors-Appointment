import React from "react";
import "./ContactMessage.css";
import LocationMap from "./LocationMap";
import Messageform from "./Messageform";

const ContactMessage = () => {
  return (
  <>
    <div className="row message-container">
      <div className="col-md-4">
        <LocationMap />
      </div>
      <div className="col-md-6">
        <Messageform />
      </div>
    </div>
  </>
  );
};

export default ContactMessage;
