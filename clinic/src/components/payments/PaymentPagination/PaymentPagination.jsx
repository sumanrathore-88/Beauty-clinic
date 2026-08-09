"use client";

import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import styles from "./PaymentPagination.module.scss";

export default function PaymentPagination({
  currentPage,
  totalPages,
  setCurrentPage,
  totalItems,
  itemsPerPage = 10,
}) {
  const start =
    totalItems === 0
      ? 0
      : (currentPage - 1) *
          itemsPerPage +
        1;

  const end = Math.min(
    currentPage * itemsPerPage,
    totalItems
  );

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(
        currentPage - 1
      );
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(
        currentPage + 1
      );
    }
  };

  return (
    <div className={styles.pagination}>
      <div className={styles.info}>
        Showing{" "}
        <strong>
          {start}-{end}
        </strong>{" "}
        out of{" "}
        <strong>
          {totalItems}
        </strong>{" "}
        invoices
      </div>

      <div className={styles.pages}>
        <button
          type="button"
          className={styles.arrow}
          onClick={
            handlePrevious
          }
          disabled={currentPage === 1}
        >
          <FiChevronLeft />
        </button>

        {Array.from(
          { length: totalPages },
          (_, index) => (
            <button
              key={index + 1}
              type="button"
              className={`${
                styles.page
              } ${
                currentPage ===
                index + 1
                  ? styles.active
                  : ""
              }`}
              onClick={() =>
                setCurrentPage(
                  index + 1
                )
              }
            >
              {index + 1}
            </button>
          )
        )}

        <button
          type="button"
          className={styles.arrow}
          onClick={handleNext}
          disabled={
            currentPage ===
            totalPages
          }
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}