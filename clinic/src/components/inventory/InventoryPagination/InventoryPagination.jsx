"use client";

import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import styles from "./InventoryPagination.module.scss";

export default function InventoryPagination({
  currentPage,
  totalPages,
  onPageChange = () => {},
}) {
  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className={styles.pagination}>
      <button
        type="button"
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

      <button
        type="button"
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