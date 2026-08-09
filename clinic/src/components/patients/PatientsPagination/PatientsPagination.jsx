"use client";

import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import styles from "./PatientsPagination.module.scss";

export default function PatientsPagination({
  currentPage,
  totalPages,
  setCurrentPage,
  totalPatients,
}) {
  if (totalPages <= 1) return null;

  return (
    <div className={styles.pagination}>
      <div className={styles.info}>
        Showing Page{" "}
        <strong>{currentPage}</strong> of{" "}
        <strong>{totalPages}</strong>

        <span>
          ({totalPatients} Patients)
        </span>
      </div>

      <div className={styles.controls}>
        <button
          onClick={() =>
            setCurrentPage((prev) =>
              Math.max(prev - 1, 1)
            )
          }
          disabled={currentPage === 1}
        >
          <FiChevronLeft />
        </button>

        {Array.from(
          { length: totalPages },
          (_, index) => (
            <button
              key={index}
              onClick={() =>
                setCurrentPage(index + 1)
              }
              className={
                currentPage === index + 1
                  ? styles.active
                  : ""
              }
            >
              {index + 1}
            </button>
          )
        )}

        <button
          onClick={() =>
            setCurrentPage((prev) =>
              Math.min(prev + 1, totalPages)
            )
          }
          disabled={currentPage === totalPages}
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}