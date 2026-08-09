"use client";

import { useEffect, useState } from "react";

import styles from "./EditSurgeryModal.module.scss";

const initialForm = {
  id: "",
  room: "OR 1",
  day: "Tuesday",
  date: 19,
  time: "",
  doctor: "",
  surgery: "",
  category: "Dermatology",
  color: "green",
};

export default function EditSurgeryModal({
  surgery,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (surgery) {
      setForm(surgery);
    }
  }, [surgery]);

  if (!surgery) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(form);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Edit Surgery</h2>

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
            />

            <input
              name="time"
              value={form.time}
              onChange={handleChange}
            />

            <input
              name="doctor"
              value={form.doctor}
              onChange={handleChange}
            />

            <input
              name="surgery"
              value={form.surgery}
              onChange={handleChange}
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>Dermatology</option>
              <option>Body Contouring</option>
              <option>Laser Treatments</option>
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
              Update Surgery
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}