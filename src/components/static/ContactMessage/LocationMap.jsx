import React from "react";

const LocationMap = () => {
  return (
    <div className="location-map">
      <iframe
        src="https://maps.google.com/maps?q=Lahore,Pakistan&hl=en&z=12&output=embed"
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Hospital location map"
      />
    </div>
  );
};

export default LocationMap;
