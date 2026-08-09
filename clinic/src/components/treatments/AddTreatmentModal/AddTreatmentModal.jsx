"use client";

import { useState } from "react";

import styles from "./AddTreatmentModal.module.scss";

const initialForm = {
  image: "",
  category: "Non-Surgical",
  name: "",
  description: "",
  duration: "",
  price: "",
  rating: "",
  doctors: "",
};

export default function AddTreatmentModal({
  open,
  onClose,
  onSave,
}) {
  const [form, setForm] =
    useState(initialForm);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      id: Date.now(),
      ...form,
      doctors: form.doctors
        .split(",")
        .map((doctor) =>
          doctor.trim()
        ),
    });

    setForm(initialForm);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Add Treatment</h2>

        <form onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <input
              name="image"
              placeholder="Image URL"
              value={form.image}
              onChange={handleChange}
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>
                Non-Surgical
              </option>

              <option>
                Surgical
              </option>
            </select>

            <input
              name="name"
              placeholder="Treatment Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="duration"
              placeholder="Duration"
              value={form.duration}
              onChange={handleChange}
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={form.price}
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

            <textarea
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
            />

            <textarea
              name="doctors"
              placeholder="Doctors (comma separated)"
              value={form.doctors}
              onChange={handleChange}
            />
          </div>

          <div className={styles.actions}>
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
              Save Treatment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}