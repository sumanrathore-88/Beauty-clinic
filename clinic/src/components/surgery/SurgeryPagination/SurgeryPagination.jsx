"use client";

import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import styles from "./SurgeryPagination.module.scss";

export default function SurgeryPagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className={styles.pagination}>
      <button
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
            onClick={() => onPageChange(page)}
            className={
              currentPage === page
                ? styles.active
                : ""
            }
          >
            {page}
          </button>
        ))}
      </div>

      <button
        className={styles.arrow}
        disabled={currentPage === totalPages}
        onClick={() =>
          onPageChange(currentPage + 1)
        }
      >
        <FiChevronRight />
      </button>
    </div>
  );
}