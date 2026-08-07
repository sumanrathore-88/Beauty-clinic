"use client";

import { useState } from "react";

import {
  FiCreditCard,
  FiDollarSign,
} from "react-icons/fi";

import {
  FaCcVisa,
  FaCcMastercard,
  FaPaypal,
} from "react-icons/fa";

import styles from "./PaymentMethod.module.scss";

export default function PaymentMethod() {
  const [method, setMethod] =
    useState("Credit Card");

  const methods = [
    {
      id: "Credit Card",
      icon: <FaCcVisa />,
    },
    {
      id: "Debit Card",
      icon: <FaCcMastercard />,
    },
    {
      id: "PayPal",
      icon: <FaPaypal />,
    },
    {
      id: "Cash on Delivery",
      icon: <FiDollarSign />,
    },
  ];

  return (
    <section className={styles.card}>
      <h2>Payment Method</h2>

      <div className={styles.methods}>
        {methods.map((item) => (
          <label
            key={item.id}
            className={`${styles.option} ${
              method === item.id
                ? styles.active
                : ""
            }`}
          >
            <input
              type="radio"
              name="payment"
              checked={
                method === item.id
              }
              onChange={() =>
                setMethod(item.id)
              }
            />

            <span className={styles.icon}>
              {item.icon}
            </span>

            <span>{item.id}</span>
          </label>
        ))}
      </div>

      {(method === "Credit Card" ||
        method === "Debit Card") && (
        <div className={styles.form}>
          <div className={styles.field}>
            <label>
              Card Holder
            </label>

            <input
              type="text"
              placeholder="John Doe"
            />
          </div>

          <div className={styles.field}>
            <label>
              Card Number
            </label>

            <input
              type="text"
              placeholder="1234 5678 9012 3456"
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>
                Expiry
              </label>

              <input
                type="text"
                placeholder="MM/YY"
              />
            </div>

            <div className={styles.field}>
              <label>CVV</label>

              <input
                type="password"
                placeholder="***"
              />
            </div>
          </div>
        </div>
      )}

      {method === "PayPal" && (
        <div className={styles.info}>
          Continue with your PayPal
          account after clicking
          <strong>
            {" "}
            Place Order
          </strong>
          .
        </div>
      )}

      {method ===
        "Cash on Delivery" && (
        <div className={styles.info}>
          Pay when your treatment is
          confirmed at the clinic.
        </div>
      )}
    </section>
  );
}