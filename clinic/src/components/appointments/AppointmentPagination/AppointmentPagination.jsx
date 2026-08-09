"use client";

import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import styles from "./AppointmentPagination.module.scss";

export default function AppointmentPagination({
  currentPage = 1,
  totalPages = 5,
  onPageChange = () => {},
}) {
  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className={styles.pagination}>
      <button
        disabled={currentPage === 1}
        onClick={() =>
          onPageChange(currentPage - 1)
        }
      >
        <FiChevronLeft />
      </button>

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

      <button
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