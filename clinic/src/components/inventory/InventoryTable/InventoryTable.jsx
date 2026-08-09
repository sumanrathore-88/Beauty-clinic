"use client";

import Image from "next/image";

import {
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import styles from "./InventoryTable.module.scss";

export default function InventoryTable({
  products,
  onView = () => {},
  onEdit = () => {},
  onDelete = () => {},
}) {
  if (!products.length) {
    return (
      <div className={styles.empty}>
        <h2>No Products Found</h2>

        <p>
          There are no products matching
          your search criteria.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Product</th>

            <th>Category</th>

            <th>Brand</th>

            <th>Price</th>

            <th>Stock</th>

            <th>Status</th>

            <th>Supplier</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <div className={styles.product}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={56}
                    height={56}
                  />

                  <div>
                    <h4>{product.name}</h4>

                    <span>
                      #{product.id}
                    </span>
                  </div>
                </div>
              </td>

              <td>
                {product.category}
              </td>

              <td>
                {product.brand}
              </td>

              <td
                className={styles.price}
              >
                ${product.price}
              </td>

              <td>
                {product.stock}
              </td>

              <td>
                <span
                  className={`${styles.badge} ${
                    styles[
                      product.status
                        .toLowerCase()
                        .replaceAll(
                          " ",
                          ""
                        )
                    ]
                  }`}
                >
                  {product.status}
                </span>
              </td>

              <td>
                {product.supplier}
              </td>

              <td>
                <div
                  className={
                    styles.actions
                  }
                >
                  <button
                    onClick={() =>
                      onView(product)
                    }
                  >
                    <FiEye />
                  </button>

                  <button
                    onClick={() =>
                      onEdit(product)
                    }
                  >
                    <FiEdit2 />
                  </button>

                  <button
                    onClick={() =>
                      onDelete(
                        product
                      )
                    }
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}