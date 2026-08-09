"use client";

import { useEffect, useState } from "react";

import styles from "./EditDoctorModal.module.scss";

const emptyDoctor = {
  id: "",
  name: "",
  specialization: "",
  phone: "",
  email: "",
  experience: "",
  rating: 5,
  reviews: 0,
  status: "Available",
  image: "",
};

export default function EditDoctorModal({
  doctor,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(emptyDoctor);

  useEffect(() => {
    if (doctor) {
      setForm(doctor);
    }
  }, [doctor]);

  if (!doctor) return null;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...form,
      rating: Number(form.rating),
      reviews: Number(form.reviews),
    });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>Edit Doctor</h2>

          <button
            type="button"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <form
          className={styles.form}
          onSubmit={handleSubmit}
        >
          <input
            name="id"
            value={form.id}
            readOnly
          />

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="specialization"
            value={form.specialization}
            onChange={handleChange}
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="experience"
            value={form.experience}
            onChange={handleChange}
          />

          <input
            type="number"
            step="0.1"
            name="rating"
            value={form.rating}
            onChange={handleChange}
          />

          <input
            name="image"
            value={form.image}
            onChange={handleChange}
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option>Available</option>
            <option>Busy</option>
            <option>Offline</option>
          </select>

          <div className={styles.footer}>
            <button
              type="button"
              className={styles.cancel}
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.save}
            >
              Update Doctor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}