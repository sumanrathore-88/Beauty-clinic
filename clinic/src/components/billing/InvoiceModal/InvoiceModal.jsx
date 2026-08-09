"use client";

import Image from "next/image";

import {
  FiX,
  FiDownload,
  FiPrinter,
} from "react-icons/fi";

import styles from "./InvoiceModal.module.scss";

export default function InvoiceModal({
  bill,
  onClose,
}) {
  if (!bill) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Header */}

        <div className={styles.header}>
          <h2>Invoice Details</h2>

          <button
            onClick={onClose}
          >
            <FiX />
          </button>
        </div>

        {/* Invoice */}

        <div className={styles.invoice}>
          <div className={styles.top}>
            <div>
              <h3>{bill.id}</h3>

              <p>
                Invoice Date :
                {" "}
                {bill.invoiceDate}
              </p>

              <p>
                Due Date :
                {" "}
                {bill.dueDate}
              </p>
            </div>

            <div
              className={styles.patient}
            >
              <Image
                src={bill.patientImage}
                alt={bill.patient}
                width={70}
                height={70}
              />

              <div>
                <h4>{bill.patient}</h4>

                <span>
                  {bill.doctor}
                </span>
              </div>
            </div>
          </div>

          <table>
            <tbody>
              <tr>
                <td>Treatment</td>

                <td>
                  {bill.treatment}
                </td>
              </tr>

              <tr>
                <td>
                  Payment Method
                </td>

                <td>
                  {bill.paymentMethod}
                </td>
              </tr>

              <tr>
                <td>Amount</td>

                <td>
                  ${bill.amount}
                </td>
              </tr>

              <tr>
                <td>Tax</td>

                <td>
                  ${bill.tax}
                </td>
              </tr>

              <tr
                className={
                  styles.total
                }
              >
                <td>Total</td>

                <td>
                  ${bill.total}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}

        <div className={styles.footer}>
          <button
            className={
              styles.download
            }
          >
            <FiDownload />

            Download
          </button>

          <button
            className={
              styles.print
            }
          >
            <FiPrinter />

            Print
          </button>
        </div>
      </div>
    </div>
  );
}