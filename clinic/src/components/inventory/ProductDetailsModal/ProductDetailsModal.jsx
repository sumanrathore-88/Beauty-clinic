"use client";

import Image from "next/image";

import { FiX } from "react-icons/fi";

import styles from "./ProductDetailsModal.module.scss";

export default function ProductDetailsModal({
  open,
  product,
  onClose,
}) {
  if (!open || !product) return null;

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

        <div className={styles.image}>
          <Image
            src={product.image}
            alt={product.name}
            width={320}
            height={320}
          />
        </div>

        <div className={styles.content}>
          <span className={styles.category}>
            {product.category}
          </span>

          <h2>{product.name}</h2>

          <div className={styles.grid}>
            <div>
              <label>Brand</label>

              <span>{product.brand}</span>
            </div>

            <div>
              <label>Supplier</label>

              <span>
                {product.supplier}
              </span>
            </div>

            <div>
              <label>Price</label>

              <span>
                ${product.price}
              </span>
            </div>

            <div>
              <label>Stock</label>

              <span>
                {product.stock}
              </span>
            </div>

            <div>
              <label>Status</label>

              <span
                className={
                  styles.status
                }
              >
                {product.status}
              </span>
            </div>
          </div>

          <button
            className={styles.button}
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}