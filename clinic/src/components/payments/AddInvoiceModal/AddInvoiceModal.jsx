"use client";

import { useEffect, useState } from "react";

import {
  customerOptions,
  paymentMethodOptions,
  statusOptions,
} from "../paymentsData";

import styles from "./AddInvoiceModal.module.scss";

const initialForm = {
  id: "",
  patient: "",
  treatment: "",
  paymentMethod: "Credit Card",
  amount: "",
  date: "",
  status: "Pending",
  image: "",
};

export default function AddInvoiceModal({
  open,
  onClose,
  onSave,
}) {
  const [form, setForm] =
    useState(initialForm);

  useEffect(() => {
    if (open) {
      setForm({
        ...initialForm,
        id: `BT-INV-${String(
          Date.now()
        ).slice(-4)}`,
      });
    }
  }, [open]);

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
      ...form,
      amount: Number(form.amount),
      image:
        form.image ||
        "https://randomuser.me/api/portraits/lego/1.jpg",
    });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Add Invoice</h2>

        <form onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <input
              type="text"
              name="id"
              value={form.id}
              readOnly
            />

            <select
              name="patient"
              value={form.patient}
              onChange={handleChange}
              required
            >
              <option value="">
                Select Patient
              </option>

              {customerOptions
                .filter(
                  (item) =>
                    item !==
                    "All Customer"
                )
                .map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}
            </select>

            <input
              type="text"
              name="treatment"
              placeholder="Treatment"
              value={form.treatment}
              onChange={handleChange}
              required
            />

            <select
              name="paymentMethod"
              value={
                form.paymentMethod
              }
              onChange={handleChange}
            >
              {paymentMethodOptions.map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                )
              )}
            </select>

            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={form.amount}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              {statusOptions
                .filter(
                  (item) =>
                    item !==
                    "All Status"
                )
                .map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}
            </select>

            <input
              type="url"
              name="image"
              placeholder="Avatar URL (Optional)"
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
              Save Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}