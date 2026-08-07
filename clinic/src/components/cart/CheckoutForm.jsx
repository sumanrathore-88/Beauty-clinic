"use client";

import { useState } from "react";

import styles from "./CheckoutForm.module.scss";

export default function CheckoutForm() {
  const [formData, setFormData] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      notes: "",
    });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  return (
    <section className={styles.card}>
      <h2>Billing Details</h2>

      <div className={styles.grid}>
        <div className={styles.field}>
          <label>Full Name</label>

          <input
            type="text"
            name="fullName"
            placeholder="John Doe"
            value={formData.fullName}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>Phone Number</label>

          <input
            type="tel"
            name="phone"
            placeholder="+1 234 567 890"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>City</label>

          <input
            type="text"
            name="city"
            placeholder="New York"
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        <div
          className={`${styles.field} ${styles.full}`}
        >
          <label>Address</label>

          <input
            type="text"
            name="address"
            placeholder="Street Address"
            value={formData.address}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>State</label>

          <input
            type="text"
            name="state"
            placeholder="California"
            value={formData.state}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>ZIP Code</label>

          <input
            type="text"
            name="zipCode"
            placeholder="10001"
            value={formData.zipCode}
            onChange={handleChange}
          />
        </div>

        <div
          className={`${styles.field} ${styles.full}`}
        >
          <label>Order Notes</label>

          <textarea
            rows="5"
            name="notes"
            placeholder="Additional notes..."
            value={formData.notes}
            onChange={handleChange}
          />
        </div>
      </div>
    </section>
  );
}