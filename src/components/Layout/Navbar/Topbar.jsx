import React from "react";

const Topbar = () => {
  return (
    <>
      <div className="topbar-container topbar-desktop">
        <span className="topbar-item">
          <i className="fa-solid fa-phone-volume" aria-hidden="true" />
          <span>Emergency: 1234567890</span>
        </span>
        <span className="topbar-item">
          <i className="fa-solid fa-clock" aria-hidden="true" />
          <span>10:00 AM – 10:00 PM</span>
        </span>
        <span className="topbar-item topbar-hide-md">
          <i className="fa-solid fa-envelope" aria-hidden="true" />
          <span>malik123@gmail.com</span>
        </span>
        <span className="topbar-item topbar-hide-sm">
          <i className="fa-solid fa-globe" aria-hidden="true" />
          <span>English</span>
        </span>
      </div>

      <div className="topbar-mobile">
        <a href="tel:1234567890" className="topbar-mobile-link">
          <i className="fa-solid fa-phone-volume" aria-hidden="true" />
          Emergency: 1234567890
        </a>
      </div>
    </>
  );
};

export default Topbar;
