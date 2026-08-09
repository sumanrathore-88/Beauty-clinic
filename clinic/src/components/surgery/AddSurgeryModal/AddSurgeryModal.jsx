"use client";

import { useState } from "react";

import styles from "./AddSurgeryModal.module.scss";

const initialForm = {
  room: "OR 1",
  day: "Tuesday",
  date: 19,
  time: "",
  doctor: "",
  surgery: "",
  category: "Dermatology",
  color: "green",
};

export default function AddSurgeryModal({
  open,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(initialForm);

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
    });

    setForm(initialForm);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Add Surgery</h2>

        <form onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <select
              name="room"
              value={form.room}
              onChange={handleChange}
            >
              <option>OR 1</option>
              <option>OR 2</option>
              <option>OR 3</option>
            </select>

            <select
              name="day"
              value={form.day}
              onChange={handleChange}
            >
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
              <option>Friday</option>
            </select>

            <input
              type="number"
              name="date"
              value={form.date}
              onChange={handleChange}
              placeholder="Date"
            />

            <input
              name="time"
              value={form.time}
              onChange={handleChange}
              placeholder="Time (9:00 AM)"
              required
            />

            <input
              name="doctor"
              value={form.doctor}
              onChange={handleChange}
              placeholder="Doctor"
              required
            />

            <input
              name="surgery"
              value={form.surgery}
              onChange={handleChange}
              placeholder="Surgery"
              required
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>Dermatology</option>
              <option>Body Contouring</option>
              <option>Aesthetic Medicine</option>
              <option>Plastic Surgery</option>
              <option>Cosmetic Surgery</option>
              <option>Reconstructive Surgery</option>
            </select>

            <select
              name="color"
              value={form.color}
              onChange={handleChange}
            >
              <option value="green">Green</option>
              <option value="peach">Peach</option>
              <option value="gray">Gray</option>
            </select>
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
              Save Surgery
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}