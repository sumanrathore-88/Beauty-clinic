"use client";

import { useEffect, useState } from "react";

import PaymentRow from "../PaymentRow/PaymentRow";

import styles from "./PaymentsTable.module.scss";

export default function PaymentsTable({
  payments,
  onView,
  onEdit,
  onDelete,
}) {
  const [selectedRows, setSelectedRows] =
    useState([]);

  useEffect(() => {
    setSelectedRows([]);
  }, [payments]);

  const isAllSelected =
    payments.length > 0 &&
    selectedRows.length === payments.length;

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(
        payments.map((item) => item.id)
      );
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id)
        ? prev.filter(
            (item) => item !== id
          )
        : [...prev, id]
    );
  };

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.checkbox}>
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={
                  handleSelectAll
                }
              />
            </th>

            <th>Invoice ID</th>

            <th>Patient</th>

            <th>Treatment</th>

            <th>Payment Method</th>

            <th>Amount</th>

            <th>Date</th>

            <th>Status</th>

            <th className={styles.action}>
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {payments.length > 0 ? (
            payments.map(
              (payment) => (
                <PaymentRow
                  key={payment.id}
                  payment={payment}
                  selected={selectedRows.includes(
                    payment.id
                  )}
                  onSelect={
                    handleSelectRow
                  }
                  onView={
                    onView
                  }
                  onEdit={
                    onEdit
                  }
                  onDelete={
                    onDelete
                  }
                />
              )
            )
          ) : (
            <tr>
              <td
                colSpan={9}
                className={
                  styles.empty
                }
              >
                No invoice found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}