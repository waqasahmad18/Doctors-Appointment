import React, { useState } from "react";
import PasswordInput from "../../components/Auth/PasswordInput";
import { showSuccess, showError } from "../../utils/appToast";
import { useAuth } from "../../context/AuthContext";
import "./User.css";

const ResetPassword = ({ isOpen, onClose }) => {
  const { resetPassword } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      showError("New passwords do not match", "reset-password-mismatch");
      return;
    }

    setSaving(true);
    try {
      await resetPassword(currentPassword, newPassword);
      showSuccess("Password reset successfully", "reset-password-success");
      handleClose();
    } catch (error) {
      showError(error.message || "Password reset failed", "reset-password-error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="editModal modal d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content reset-password-modal">
          <div className="modal-header">
            <h5 className="modal-title">Reset Password</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={handleClose}
            />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <p className="reset-password-hint">
                Enter your current password and choose a new password.
              </p>

              <div className="reset-password-field">
                <label htmlFor="currentPassword">Current Password</label>
                <PasswordInput
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="enter current password"
                  required
                />
              </div>

              <div className="reset-password-field">
                <label htmlFor="newPassword">New Password</label>
                <PasswordInput
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="enter new password"
                  minLength={6}
                  required
                />
              </div>

              <div className="reset-password-field">
                <label htmlFor="confirmPassword">Confirm New Password</label>
                <PasswordInput
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="confirm new password"
                  minLength={6}
                  required
                />
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={handleClose}>
                Close
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? "Saving..." : "Reset Password"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
