"use client";

import { useEffect, useState } from "react";

import {
  doctorOptions,
  genderOptions,
  statusOptions,
  treatmentOptions,
} from "../patientFormData";

import styles from "./AddPatientModal.module.scss";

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

export default function AddPatientModal({
  open,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (open) {
      setForm({
        ...initialForm,
        id: `PB-${Date.now()}`,
      });
    }
  }, [open]);

  if (!open) return null;

  const handleChange = ({ target }) => {
    const { name, value } = target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(form);

    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Add Patient</h2>

        <form onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <input
              type="text"
              name="name"
              placeholder="Patient Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={form.age}
              onChange={handleChange}
              required
            />

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
            >
              {genderOptions.map((gender) => (
                <option
                  key={gender}
                  value={gender}
                >
                  {gender}
                </option>
              ))}
            </select>

            <select
              name="doctor"
              value={form.doctor}
              onChange={handleChange}
              required
            >
              <option value="">
                Select Doctor
              </option>

              {doctorOptions.map((doctor) => (
                <option
                  key={doctor.id}
                  value={doctor.name}
                >
                  {doctor.name}
                </option>
              ))}
            </select>

            <select
              name="treatment"
              value={form.treatment}
              onChange={handleChange}
              required
            >
              <option value="">
                Select Treatment
              </option>

              {treatmentOptions.map(
                (treatment) => (
                  <option
                    key={treatment.id}
                    value={treatment.name}
                  >
                    {treatment.name}
                  </option>
                )
              )}
            </select>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />

            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              required
            >
              {statusOptions.map((status) => (
                <option
                  key={status}
                  value={status}
                >
                  {status}
                </option>
              ))}
            </select>

            <input
              type="url"
              name="image"
              placeholder="Avatar Image URL"
              value={form.image}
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
              Save Patient
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}