"use client";

import Image from "next/image";

import {
  FiX,
  FiUser,
  FiCreditCard,
  FiDollarSign,
  FiCalendar,
  FiFileText,
  FiCheckCircle,
} from "react-icons/fi";

import styles from "./PaymentDetailsModal.module.scss";

export default function PaymentDetailsModal({
  invoice,
  onClose,
}) {
  if (!invoice) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>Invoice Details</h2>

          <button
            type="button"
            onClick={onClose}
          >
            <FiX />
          </button>
        </div>

        <div className={styles.profile}>
          <Image
            src={invoice.image}
            alt={invoice.patient}
            width={90}
            height={90}
          />

          <div>
            <h3>{invoice.patient}</h3>

            <p>{invoice.id}</p>
          </div>
        </div>

        <div className={styles.details}>
          <div className={styles.item}>
            <FiFileText />

            <div>
              <span>Treatment</span>

              <strong>
                {invoice.treatment}
              </strong>
            </div>
          </div>

          <div className={styles.item}>
            <FiCreditCard />

            <div>
              <span>
                Payment Method
              </span>

              <strong>
                {
                  invoice.paymentMethod
                }
              </strong>
            </div>
          </div>

          <div className={styles.item}>
            <FiDollarSign />

            <div>
              <span>Amount</span>

              <strong>
                ${invoice.amount}
              </strong>
            </div>
          </div>

          <div className={styles.item}>
            <FiCalendar />

            <div>
              <span>Date</span>

              <strong>
                {invoice.date}
              </strong>
            </div>
          </div>

          <div className={styles.item}>
            <FiCheckCircle />

            <div>
              <span>Status</span>

              <strong
                className={
                  styles[
                    invoice.status.toLowerCase()
                  ]
                }
              >
                {invoice.status}
              </strong>
            </div>
          </div>

          <div className={styles.item}>
            <FiUser />

            <div>
              <span>Patient</span>

              <strong>
                {invoice.patient}
              </strong>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}