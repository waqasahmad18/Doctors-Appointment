import { useCallback, useEffect, useState } from "react";
import { adminApiRequest } from "../utils/adminApi";
import { showError, showSuccess } from "../utils/appToast";
import "./AdminPages.css";

const emptyDoctor = {
  name: "",
  speciality: "",
  pic: "/images/doctors/ahmed.jpg",
  degree: "",
  about: "",
  experience: "",
  fee: "",
  available: true,
  icon: "fa-solid fa-user-doctor",
};

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyDoctor);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadDoctors = useCallback(async () => {
    try {
      const data = await adminApiRequest("/api/admin/doctors");
      setDoctors(data.doctors || []);
    } catch (err) {
      showError(err.message || "Failed to load doctors");
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDoctors();
  }, [loadDoctors]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      ...form,
      experience: Number(form.experience) || 0,
      fee: Number(form.fee) || 0,
    };

    try {
      if (editing) {
        await adminApiRequest(`/api/admin/doctors/${editing}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        showSuccess("Doctor updated");
      } else {
        await adminApiRequest("/api/admin/doctors", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        showSuccess("Doctor added");
      }

      setForm(emptyDoctor);
      setEditing(null);
      loadDoctors();
    } catch (err) {
      showError(err.message || "Save failed");
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (doc) => {
    setEditing(doc._id);
    setForm({
      name: doc.name,
      speciality: doc.speciality,
      pic: doc.pic || "",
      degree: doc.degree || "",
      about: doc.about || "",
      experience: doc.experience ?? "",
      fee: doc.fee ?? "",
      available: doc.available !== false,
      icon: doc.icon || "fa-solid fa-user-doctor",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditing(null);
    setForm(emptyDoctor);
  };

  const handleRemove = async (id, name) => {
    if (!window.confirm(`Remove doctor "${name}"?`)) return;

    try {
      await adminApiRequest(`/api/admin/doctors/${id}`, { method: "DELETE" });
      showSuccess("Doctor removed");
      if (editing === id) cancelEdit();
      loadDoctors();
    } catch (err) {
      showError(err.message || "Remove failed");
    }
  };

  return (
    <>
      <h1 className="admin-section-title">DOCTORS</h1>

      <div className="admin-panel-card">
        <h3>{editing ? "Edit Doctor" : "Add Doctor"}</h3>
        <form onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <input
              name="name"
              placeholder="Doctor name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              name="speciality"
              placeholder="Speciality"
              value={form.speciality}
              onChange={handleChange}
              required
            />
            <input
              name="degree"
              placeholder="Degree"
              value={form.degree}
              onChange={handleChange}
            />
            <input
              name="fee"
              type="number"
              placeholder="Fee"
              value={form.fee}
              onChange={handleChange}
              required
            />
            <input
              name="experience"
              type="number"
              placeholder="Experience (years)"
              value={form.experience}
              onChange={handleChange}
            />
            <input
              name="pic"
              placeholder="Image path e.g. /images/doctors/name.jpg"
              value={form.pic}
              onChange={handleChange}
            />
            <input
              name="icon"
              placeholder="FontAwesome icon class"
              value={form.icon}
              onChange={handleChange}
            />
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                name="available"
                type="checkbox"
                checked={form.available}
                onChange={handleChange}
              />
              Available for booking
            </label>
            <textarea
              name="about"
              placeholder="About doctor"
              value={form.about}
              onChange={handleChange}
            />
          </div>
          <div className="admin-form-actions">
            <button
              type="submit"
              className="admin-btn admin-btn-primary"
              disabled={submitting}
            >
              {submitting ? "PLEASE WAIT..." : editing ? "UPDATE DOCTOR" : "ADD DOCTOR"}
            </button>
            {editing && (
              <button
                type="button"
                className="admin-btn admin-btn-secondary"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="admin-table-wrap">
        {loading ? (
          <p className="admin-empty">Loading...</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>SNO</th>
                <th>Image</th>
                <th>Name</th>
                <th>Speciality</th>
                <th>Fee</th>
                <th>Available</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {doctors.length === 0 ? (
                <tr>
                  <td colSpan={7} className="admin-empty">
                    No doctors found
                  </td>
                </tr>
              ) : (
                doctors.map((doc, index) => (
                  <tr key={doc._id}>
                    <td>{index + 1}</td>
                    <td>
                      <img
                        src={doc.pic || "/images/doctors/ahmed.jpg"}
                        alt={doc.name}
                        className="admin-doctor-img"
                      />
                    </td>
                    <td>{doc.name}</td>
                    <td>{doc.speciality}</td>
                    <td>{doc.fee}</td>
                    <td>{doc.available ? "Yes" : "No"}</td>
                    <td>
                      <div className="admin-action-btns">
                        <button
                          type="button"
                          className="admin-btn admin-btn-primary"
                          onClick={() => startEdit(doc)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn-danger"
                          onClick={() => handleRemove(doc._id, doc.name)}
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default AdminDoctors;
