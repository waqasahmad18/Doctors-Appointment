import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { showSuccess } from "../../utils/appToast";
import { useAuth } from "../../context/AuthContext";
import UserAvatar from "../../components/User/UserAvatar";
import EditUserProfile from "./EditUserProfile";
import ResetPassword from "./ResetPassword";
import "./User.css";

const UserProfile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    showSuccess("logout successfully", "logout-success");
  };

  if (!user) return null;

  const display = (value) => (value ? value : "—");

  return (
    <>
      <div className="container mt-5 user-profile-page">
        <div className="row">
          <h4 className="text-center mb-4">
            Manage Your Accounts &amp; Appointments
          </h4>

          <div className="col-md-3">
            <UserAvatar pic={user.pic} name={user.name} size="lg" />
          </div>

          <div className="col-md-8 mt-3">
            <div className="user-container mb-3">
              <h6>
                <strong>Name:</strong> {display(user.name)}
              </h6>
              <h6>
                <strong>Gender:</strong> {display(user.gender)}
              </h6>
              <h6>
                <strong>DOB:</strong> {display(user.dob)}
              </h6>
              <h6>
                <strong>Email:</strong> {display(user.email)}
              </h6>
              <h6>
                <strong>Phone:</strong> {display(user.phone)}
              </h6>
              <h6>
                <strong>Address:</strong> {display(user.address)}
              </h6>
            </div>

            <div className="button-container mt-5">
              <button
                type="button"
                className="btn btn-warning"
                onClick={() => setIsOpen(true)}
              >
                <i className="fa-solid fa-pen-to-square" /> Edit Profile
              </button>

              <button
                type="button"
                className="btn btn-info text-white ms-3"
                onClick={() => setResetOpen(true)}
              >
                <i className="fa-solid fa-key" /> Reset Password
              </button>

              <button
                type="button"
                className="btn btn-primary ms-3"
                onClick={() => navigate("/user/appointments")}
              >
                <i className="fa-solid fa-list" /> Appointments
              </button>

              <button
                type="button"
                className="btn btn-danger ms-3"
                onClick={handleLogout}
              >
                <i className="fa-solid fa-power-off" /> LOGOUT
              </button>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <EditUserProfile isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}

      {resetOpen && (
        <ResetPassword isOpen={resetOpen} onClose={() => setResetOpen(false)} />
      )}
    </>
  );
};

export default UserProfile;
