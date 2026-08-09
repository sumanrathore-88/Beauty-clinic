"use client";

import { useState } from "react";

import styles from "./AddPaymentModal.module.scss";

const initialForm = {
  id: "",
  patient: "",
  patientImage: "",
  doctor: "",
  treatment: "",
  amount: "",
  tax: "",
  total: "",
  paymentMethod: "Cash",
  paymentDate: "",
  invoiceDate: "",
  dueDate: "",
  status: "Pending",
};

export default function AddPaymentModal({
  open,
  onClose,
  onSave,
}) {
  const [form, setForm] =
    useState(initialForm);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } =
      e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const amount =
      Number(form.amount);

    const tax =
      Number(form.tax);

    onSave({
      ...form,
      total: amount + tax,
    });

    setForm(initialForm);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Add Payment</h2>

        <form
          onSubmit={handleSubmit}
        >
          <div className={styles.grid}>
            <input
              name="id"
              placeholder="Invoice ID"
              value={form.id}
              onChange={
                handleChange
              }
              required
            />

            <input
              name="patient"
              placeholder="Patient Name"
              value={form.patient}
              onChange={
                handleChange
              }
              required
            />

            <input
              name="patientImage"
              placeholder="Patient Image URL"
              value={
                form.patientImage
              }
              onChange={
                handleChange
              }
            />

            <input
              name="doctor"
              placeholder="Doctor Name"
              value={form.doctor}
              onChange={
                handleChange
              }
            />

            <input
              name="treatment"
              placeholder="Treatment"
              value={
                form.treatment
              }
              onChange={
                handleChange
              }
            />

            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={form.amount}
              onChange={
                handleChange
              }
            />

            <input
              type="number"
              name="tax"
              placeholder="Tax"
              value={form.tax}
              onChange={
                handleChange
              }
            />

            <select
              name="paymentMethod"
              value={
                form.paymentMethod
              }
              onChange={
                handleChange
              }
            >
              <option>
                Cash
              </option>
              <option>
                Credit Card
              </option>
              <option>
                Debit Card
              </option>
              <option>
                UPI
              </option>
              <option>
                Bank Transfer
              </option>
            </select>

            <select
              name="status"
              value={form.status}
              onChange={
                handleChange
              }
            >
              <option>
                Paid
              </option>
              <option>
                Pending
              </option>
              <option>
                Cancelled
              </option>
            </select>

            <input
              type="date"
              name="paymentDate"
              value={
                form.paymentDate
              }
              onChange={
                handleChange
              }
            />

            <input
              type="date"
              name="invoiceDate"
              value={
                form.invoiceDate
              }
              onChange={
                handleChange
              }
            />

            <input
              type="date"
              name="dueDate"
              value={
                form.dueDate
              }
              onChange={
                handleChange
              }
            />
          </div>

          <div
            className={styles.actions}
          >
            <button
              type="button"
              className={
                styles.cancel
              }
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={
                styles.save
              }
            >
              Save Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}