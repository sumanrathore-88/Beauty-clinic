"use client";

import { useMemo, useState } from "react";

import BillingHeader from "../BillingHeader/BillingHeader";
import BillingToolbar from "../BillingToolbar/BillingToolbar";
import BillingTable from "../BillingTable/BillingTable";
import BillingPagination from "../BillingPagination/BillingPagination";

import InvoiceModal from "../InvoiceModal/InvoiceModal";

import AddPaymentModal from "../AddPaymentModal/AddPaymentModal";
import EditPaymentModal from "../EditPaymentModal/EditPaymentModal";
import DeletePaymentModal from "../DeletePaymentModal/DeletePaymentModal";

import billingData from "../billingData";

import styles from "./BillingPage.module.scss";

export default function BillingPage() {
  const [billings, setBillings] =
    useState(billingData);

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("All");

  const [sort, setSort] =
    useState("Newest");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [selectedInvoice, setSelectedInvoice] =
    useState(null);

  const [openAdd, setOpenAdd] =
    useState(false);

  const [editingBill, setEditingBill] =
    useState(null);

  const [deletingBill, setDeletingBill] =
    useState(null);

  const itemsPerPage = 8;

  const filteredBills = useMemo(() => {
    let data = [...billings];

    if (search.trim()) {
      data = data.filter(
        (item) =>
          item.patient
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          item.id
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          item.treatment
            .toLowerCase()
            .includes(search.toLowerCase())
      );
    }

    if (status !== "All") {
      data = data.filter(
        (item) => item.status === status
      );
    }

    switch (sort) {
      case "Amount":
        data.sort(
          (a, b) => b.total - a.total
        );
        break;

      case "Oldest":
        data.sort(
          (a, b) =>
            new Date(a.paymentDate) -
            new Date(b.paymentDate)
        );
        break;

      default:
        data.sort(
          (a, b) =>
            new Date(b.paymentDate) -
            new Date(a.paymentDate)
        );
    }

    return data;
  }, [
    billings,
    search,
    status,
    sort,
  ]);

  const totalPages = Math.ceil(
    filteredBills.length /
      itemsPerPage
  );

  const displayedBills =
    filteredBills.slice(
      (currentPage - 1) *
        itemsPerPage,
      currentPage * itemsPerPage
    );

  const handleAdd = (bill) => {
    setBillings((prev) => [
      bill,
      ...prev,
    ]);

    setOpenAdd(false);
  };

  const handleUpdate = (
    updatedBill
  ) => {
    setBillings((prev) =>
      prev.map((item) =>
        item.id === updatedBill.id
          ? updatedBill
          : item
      )
    );

    setEditingBill(null);
  };

  const handleDelete = () => {
    setBillings((prev) =>
      prev.filter(
        (item) =>
          item.id !== deletingBill.id
      )
    );

    setDeletingBill(null);
  };

  return (
    <section className={styles.page}>
      <BillingHeader />

      <BillingToolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        sort={sort}
        setSort={setSort}
        onAdd={() => setOpenAdd(true)}
      />

      <BillingTable
        billings={displayedBills}
        onView={setSelectedInvoice}
        onEdit={setEditingBill}
        onDelete={setDeletingBill}
      />

      <BillingPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      <InvoiceModal
        bill={selectedInvoice}
        onClose={() =>
          setSelectedInvoice(null)
        }
      />

      <AddPaymentModal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={handleAdd}
      />

      <EditPaymentModal
        bill={editingBill}
        onClose={() =>
          setEditingBill(null)
        }
        onSave={handleUpdate}
      />

      <DeletePaymentModal
        bill={deletingBill}
        onClose={() =>
          setDeletingBill(null)
        }
        onDelete={handleDelete}
      />
    </section>
  );
}