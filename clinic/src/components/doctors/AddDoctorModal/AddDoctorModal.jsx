"use client";

import { useEffect, useState } from "react";

import styles from "./AddDoctorModal.module.scss";

const initialState = {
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

export default function AddDoctorModal({
  open,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (open) {
      setForm(initialState);
    }
  }, [open]);

  if (!open) return null;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.id ||
      !form.name ||
      !form.specialization ||
      !form.phone
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const doctor = {
      ...form,
      rating: Number(form.rating),
      reviews: Number(form.reviews),
      image:
        form.image ||
        "https://randomuser.me/api/portraits/men/32.jpg",
    };

    onSave(doctor);
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>Add Doctor</h2>

          <button onClick={onClose}>
            ✕
          </button>
        </div>

        <form
          className={styles.form}
          onSubmit={handleSubmit}
        >
          <input
            name="id"
            placeholder="Doctor ID"
            value={form.id}
            onChange={handleChange}
          />

          <input
            name="name"
            placeholder="Doctor Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="specialization"
            placeholder="Specialization"
            value={form.specialization}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="experience"
            placeholder="Experience"
            value={form.experience}
            onChange={handleChange}
          />

          <input
            type="number"
            step="0.1"
            name="rating"
            placeholder="Rating"
            value={form.rating}
            onChange={handleChange}
          />

          <input
            name="image"
            placeholder="Image URL"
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
              Save Doctor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}