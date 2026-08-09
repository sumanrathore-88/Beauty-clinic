"use client";

import { useEffect, useState } from "react";

import styles from "./EditPaymentModal.module.scss";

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

export default function EditPaymentModal({
  bill,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (bill) {
      setForm(bill);
    }
  }, [bill]);

  if (!bill) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const amount = Number(form.amount);
    const tax = Number(form.tax);

    onSave({
      ...form,
      amount,
      tax,
      total: amount + tax,
    });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Edit Payment</h2>

        <form onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <input
              name="id"
              value={form.id}
              onChange={handleChange}
              placeholder="Invoice ID"
              required
            />

            <input
              name="patient"
              value={form.patient}
              onChange={handleChange}
              placeholder="Patient Name"
              required
            />

            <input
              name="patientImage"
              value={form.patientImage}
              onChange={handleChange}
              placeholder="Patient Image URL"
            />

            <input
              name="doctor"
              value={form.doctor}
              onChange={handleChange}
              placeholder="Doctor Name"
            />

            <input
              name="treatment"
              value={form.treatment}
              onChange={handleChange}
              placeholder="Treatment"
            />

            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              placeholder="Amount"
            />

            <input
              type="number"
              name="tax"
              value={form.tax}
              onChange={handleChange}
              placeholder="Tax"
            />

            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
            >
              <option>Cash</option>
              <option>Credit Card</option>
              <option>Debit Card</option>
              <option>UPI</option>
              <option>Bank Transfer</option>
            </select>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Paid</option>
              <option>Pending</option>
              <option>Cancelled</option>
            </select>

            <input
              type="date"
              name="paymentDate"
              value={form.paymentDate}
              onChange={handleChange}
            />

            <input
              type="date"
              name="invoiceDate"
              value={form.invoiceDate}
              onChange={handleChange}
            />

            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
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
              Update Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}