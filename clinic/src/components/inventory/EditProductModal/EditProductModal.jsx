"use client";

import { useEffect, useState } from "react";

import { FiX } from "react-icons/fi";

import { toast } from "react-toastify";

import styles from "./EditProductModal.module.scss";

const initialState = {
  name: "",
  category: "Skincare",
  brand: "",
  image: "",
  price: "",
  stock: "",
  supplier: "",
};

export default function EditProductModal({
  open,
  product,
  onClose,
  onUpdate,
}) {
  const [form, setForm] =
    useState(initialState);

  useEffect(() => {
    if (product) {
      setForm(product);
    }
  }, [product]);

  if (!open || !product) return null;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedProduct = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      status:
        Number(form.stock) === 0
          ? "Out of Stock"
          : Number(form.stock) < 20
          ? "Low Stock"
          : "In Stock",
    };

    onUpdate(updatedProduct);

    toast.success(
      "Product updated successfully 🎉"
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

        <h2>Edit Product</h2>

        <form onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <div>
              <label>
                Product Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={
                  handleChange
                }
              />
            </div>

            <div>
              <label>
                Brand
              </label>

              <input
                type="text"
                name="brand"
                value={form.brand}
                onChange={
                  handleChange
                }
              />
            </div>

            <div>
              <label>
                Category
              </label>

              <select
                name="category"
                value={
                  form.category
                }
                onChange={
                  handleChange
                }
              >
                <option>
                  Skincare
                </option>

                <option>
                  Injectable
                </option>

                <option>
                  Facial
                </option>

                <option>
                  Equipment
                </option>
              </select>
            </div>

            <div>
              <label>
                Price
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={
                  handleChange
                }
              />
            </div>

            <div>
              <label>
                Stock
              </label>

              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={
                  handleChange
                }
              />
            </div>

            <div>
              <label>
                Supplier
              </label>

              <input
                type="text"
                name="supplier"
                value={
                  form.supplier
                }
                onChange={
                  handleChange
                }
              />
            </div>

            <div
              className={
                styles.full
              }
            >
              <label>
                Image URL
              </label>

              <input
                type="text"
                name="image"
                value={form.image}
                onChange={
                  handleChange
                }
              />
            </div>
          </div>

          <div
            className={
              styles.actions
            }
          >
            <button
              type="button"
              className={
                styles.cancel
              }
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={
                styles.save
              }
            >
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}