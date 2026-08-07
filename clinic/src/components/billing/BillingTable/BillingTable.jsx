"use client";

import Image from "next/image";

import {
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import styles from "./BillingTable.module.scss";

export default function BillingTable({
  billings,
  onView,
  onEdit,
  onDelete,
}) {
  if (!billings || billings.length === 0) {
    return (
      <div className={styles.empty}>
        <h3>No Billing Records Found</h3>

        <p>
          There are no invoices available at the
          moment.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Invoice ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Treatment</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Date</th>
            <th className={styles.actionsHead}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {billings.map((bill) => (
            <tr key={bill.id}>
              {/* Invoice */}

              <td>
                <strong>{bill.id}</strong>
              </td>

              {/* Patient */}

              <td>
                <div className={styles.patient}>
                  <Image
                    src={bill.patientImage}
                    alt={bill.patient}
                    width={48}
                    height={48}
                  />

                  <div>
                    <h4>{bill.patient}</h4>

                    <span>
                      {bill.paymentDate}
                    </span>
                  </div>
                </div>
              </td>

              {/* Doctor */}

              <td>{bill.doctor}</td>

              {/* Treatment */}

              <td>{bill.treatment}</td>

              {/* Total */}

              <td className={styles.amount}>
                ${bill.total}
              </td>

              {/* Payment Method */}

              <td>{bill.paymentMethod}</td>

              {/* Status */}

              <td>
                <span
                  className={`${styles.badge} ${
                    styles[
                      bill.status
                        .toLowerCase()
                        .replace(/\s/g, "")
                    ]
                  }`}
                >
                  {bill.status}
                </span>
              </td>

              {/* Invoice Date */}

              <td>{bill.invoiceDate}</td>

              {/* Actions */}

              <td>
                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.view}
                    onClick={() =>
                      onView(bill)
                    }
                  >
                    <FiEye />
                  </button>

                  <button
                    type="button"
                    className={styles.edit}
                    onClick={() =>
                      onEdit(bill)
                    }
                  >
                    <FiEdit2 />
                  </button>

                  <button
                    type="button"
                    className={styles.delete}
                    onClick={() =>
                      onDelete(bill)
                    }
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}