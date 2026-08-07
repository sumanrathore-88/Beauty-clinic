"use client";

import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import styles from "./BillingPagination.module.scss";

export default function BillingPagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className={styles.pagination}>
      <button
        type="button"
        className={styles.arrow}
        disabled={currentPage === 1}
        onClick={() =>
          onPageChange(currentPage - 1)
        }
      >
        <FiChevronLeft />
      </button>

      <div className={styles.pages}>
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={
              currentPage === page
                ? styles.active
                : ""
            }
            onClick={() =>
              onPageChange(page)
            }
          >
            {page}
          </button>
        ))}
      </div>

      <button
        type="button"
        className={styles.arrow}
        disabled={
          currentPage === totalPages
        }
        onClick={() =>
          onPageChange(currentPage + 1)
        }
      >
        <FiChevronRight />
      </button>
    </div>
  );
}