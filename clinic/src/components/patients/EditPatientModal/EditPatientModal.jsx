"use client";

import { useEffect, useState } from "react";

import styles from "./EditPatientModal.module.scss";

const initialForm = {
  id: "",
  image: "",
  name: "",
  email: "",
  phone: "",
  age: "",
  gender: "Male",
  doctor: "",
  treatment: "",
  date: "",
  time: "",
  status: "Scheduled",
};

export default function EditPatientModal({
  patient,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (patient) {
      setForm(patient);
    }
  }, [patient]);

  if (!patient) return null;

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
        <h2>Edit Patient</h2>

        <form onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Patient Name"
              required
            />

            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone"
              required
            />

            <input
              name="age"
              type="number"
              value={form.age}
              onChange={handleChange}
              placeholder="Age"
              required
            />

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <option>Male</option>
              <option>Female</option>
            </select>

            <input
              name="doctor"
              value={form.doctor}
              onChange={handleChange}
              placeholder="Doctor"
            />

            <input
              name="treatment"
              value={form.treatment}
              onChange={handleChange}
              placeholder="Treatment"
            />

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />

            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
            />

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Scheduled</option>
              <option>Completed</option>
              <option>In Progress</option>
            </select>

            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Avatar URL"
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
              Update Patient
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}