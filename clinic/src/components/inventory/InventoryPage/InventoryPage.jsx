"use client";

import { useState } from "react";

import productsData from "../productsData";

import InventoryToolbar from "../InventoryToolbar/InventoryToolbar";
import InventoryTable from "../InventoryTable/InventoryTable";
import InventoryPagination from "../InventoryPagination/InventoryPagination";

import styles from "../InventoryPage.module.scss";

export default function InventoryPage() {
  const [products] = useState(productsData);

  return (
    <section className={styles.page}>
      <InventoryToolbar />

      <InventoryTable
        products={products}
      />

      <InventoryPagination
        currentPage={1}
        totalPages={1}
      />
    </section>
  );
}