"use client";

import Image from "next/image";

import {
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import styles from "./PaymentRow.module.scss";

export default function PaymentRow({
  payment,
  selected,
  onSelect,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <tr>
      <td className={styles.checkbox}>
        <input
          type="checkbox"
          checked={selected}
          onChange={() =>
            onSelect(payment.id)
          }
        />
      </td>

      <td className={styles.invoice}>
        {payment.id}
      </td>

      <td>
        <div className={styles.patient}>
          <Image
            src={payment.image}
            alt={payment.patient}
            width={48}
            height={48}
          />

          <span>
            {payment.patient}
          </span>
        </div>
      </td>

      <td>{payment.treatment}</td>

      <td>
        <span
          className={`${styles.paymentMethod} ${
            styles[
              payment.paymentMethod
                .replace(/\s+/g, "")
                .toLowerCase()
            ]
          }`}
        >
          {payment.paymentMethod}
        </span>
      </td>

      <td className={styles.amount}>
        ${payment.amount}
      </td>

      <td>{payment.date}</td>

      <td>
        <span
          className={`${styles.status} ${
            styles[
              payment.status.toLowerCase()
            ]
          }`}
        >
          {payment.status}
        </span>
      </td>

      <td>
        <div className={styles.actions}>
          <button
            type="button"
            onClick={() =>
              onView(payment)
            }
            aria-label="View Invoice"
          >
            <FiEye />
          </button>

          <button
            type="button"
            onClick={() =>
              onEdit(payment)
            }
            aria-label="Edit Invoice"
          >
            <FiEdit2 />
          </button>

          <button
            type="button"
            onClick={() =>
              onDelete(payment)
            }
            aria-label="Delete Invoice"
          >
            <FiTrash2 />
          </button>
        </div>
      </td>
    </tr>
  );
}