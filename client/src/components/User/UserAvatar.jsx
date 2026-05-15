import React, { useState } from "react";
import "./UserAvatar.css";

const UserAvatar = ({ pic, name, size = "lg" }) => {
  const [imgError, setImgError] = useState(false);

  if (pic && !imgError) {
    return (
      <img
        src={pic}
        alt={name || "User"}
        className={`user-avatar-img user-avatar-${size}`}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div
      className={`user-avatar-icon user-avatar-${size}`}
      aria-label={name || "User"}
    >
      <i className="fa-solid fa-user" />
    </div>
  );
};

export default UserAvatar;
