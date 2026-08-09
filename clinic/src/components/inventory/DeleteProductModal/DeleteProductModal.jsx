"use client";

import {
  FiTrash2,
  FiX,
} from "react-icons/fi";

import { toast } from "react-toastify";

import styles from "./DeleteProductModal.module.scss";

export default function DeleteProductModal({
  open,
  product,
  onClose,
  onDelete,
}) {
  if (!open || !product) return null;

  const handleDelete = () => {
    onDelete(product.id);

    toast.success(
      "Product deleted successfully 🗑️"
    );

    onClose();
  };

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
    >
      <div
        className={styles.modal}
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <button
          className={styles.close}
          onClick={onClose}
        >
          <FiX />
        </button>

        <div className={styles.icon}>
          <FiTrash2 />
        </div>

        <h2>Delete Product</h2>

        <p>
          Are you sure you want to delete
          <strong>
            {" "}
            {product.name}
          </strong>
          ?
        </p>

        <p className={styles.warning}>
          This action cannot be undone.
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancel}
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className={styles.delete}
            onClick={handleDelete}
          >
            Delete Product
          </button>
        </div>
      </div>
    </div>
  );
}