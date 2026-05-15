import React, { useState } from "react";
import { showSuccess, showError } from "../../utils/appToast";
import { useAuth } from "../../context/AuthContext";
import UserAvatar from "../../components/User/UserAvatar";
import "./User.css";

const EditUserProfile = ({ isOpen, onClose }) => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    gender: user?.gender || "male",
    dob: user?.dob || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });
  const [saving, setSaving] = useState(false);

  if (!isOpen || !user) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile(form);
      showSuccess("Profile updated", "profile-updated");
      onClose();
    } catch (error) {
      showError(error.message || "Update failed", "profile-error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="editModal modal d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Edit Your Profile</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            />
          </div>

          <div className="modal-body">
            <div className="mod-details d-flex flex-column">
              <UserAvatar pic={user.pic} name={user.name} size="sm" />

              <input type="file" className="form-control mt-2" disabled />

              <input
                type="text"
                name="name"
                placeholder="Name"
                className="form-control mt-2"
                value={form.name}
                onChange={handleChange}
              />

              <div className="d-flex flex-row mt-2">
                <select
                  name="gender"
                  className="form-select me-2"
                  value={form.gender}
                  onChange={handleChange}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>

                <input
                  type="text"
                  name="dob"
                  placeholder="DOB"
                  className="form-control"
                  value={form.dob}
                  onChange={handleChange}
                />
              </div>

              <input
                type="email"
                className="form-control mt-2"
                value={user.email}
                disabled
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone"
                className="form-control mt-2"
                value={form.phone}
                onChange={handleChange}
              />

              <input
                type="text"
                name="address"
                placeholder="Address"
                className="form-control mt-2"
                value={form.address}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditUserProfile;
