"use client";

import { useEffect, useMemo, useState } from "react";

import PaymentsSummary from "../PaymentsSummary/PaymentsSummary";
import PaymentsToolbar from "../PaymentsToolbar/PaymentsToolbar";
import PaymentsTable from "../PaymentsTable/PaymentsTable";
import PaymentPagination from "../PaymentPagination/PaymentPagination";

import AddInvoiceModal from "../AddInvoiceModal/AddInvoiceModal";
import EditInvoiceModal from "../EditInvoiceModal/EditInvoiceModal";
import DeleteInvoiceModal from "../DeleteInvoiceModal/DeleteInvoiceModal";
import PaymentDetailsModal from "../PaymentDetailsModal/PaymentDetailsModal";

import paymentsData, {
  customerOptions,
  statusOptions,
} from "../paymentsData";

import styles from "./PaymentsPage.module.scss";

export default function PaymentsPage() {
  const [payments, setPayments] =
    useState(paymentsData);

  const [search, setSearch] =
    useState("");

  const [customer, setCustomer] =
    useState("All Customer");

  const [status, setStatus] =
    useState("All Status");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [openAdd, setOpenAdd] =
    useState(false);

  const [selectedInvoice, setSelectedInvoice] =
    useState(null);

  const [editInvoice, setEditInvoice] =
    useState(null);

  const [deleteInvoice, setDeleteInvoice] =
    useState(null);

  const itemsPerPage = 10;

  const filteredPayments = useMemo(() => {
    let data = [...payments];

    if (search.trim()) {
      const keyword =
        search.toLowerCase();

      data = data.filter(
        (item) =>
          item.id
            .toLowerCase()
            .includes(keyword) ||
          item.patient
            .toLowerCase()
            .includes(keyword) ||
          item.treatment
            .toLowerCase()
            .includes(keyword)
      );
    }

    if (customer !== "All Customer") {
      data = data.filter(
        (item) =>
          item.patient === customer
      );
    }

    if (status !== "All Status") {
      data = data.filter(
        (item) =>
          item.status === status
      );
    }

    return data;
  }, [
    payments,
    search,
    customer,
    status,
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    customer,
    status,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredPayments.length /
        itemsPerPage
    )
  );

  const paginatedPayments =
    filteredPayments.slice(
      (currentPage - 1) *
        itemsPerPage,
      currentPage *
        itemsPerPage
    );

  const handleAddInvoice = (
    invoice
  ) => {
    setPayments((prev) => [
      invoice,
      ...prev,
    ]);

    setOpenAdd(false);
  };

  const handleUpdateInvoice = (
    invoice
  ) => {
    setPayments((prev) =>
      prev.map((item) =>
        item.id === invoice.id
          ? invoice
          : item
      )
    );

    setEditInvoice(null);
  };

  const handleDeleteInvoice =
    () => {
      if (!deleteInvoice) return;

      setPayments((prev) =>
        prev.filter(
          (item) =>
            item.id !==
            deleteInvoice.id
        )
      );

      setDeleteInvoice(null);
    };

  return (
    <section className={styles.page}>
      <PaymentsSummary
        payments={payments}
      />

      <PaymentsToolbar
        search={search}
        setSearch={setSearch}
        customer={customer}
        setCustomer={setCustomer}
        status={status}
        setStatus={setStatus}
        customerOptions={
          customerOptions
        }
        statusOptions={
          statusOptions
        }
        onAdd={() =>
          setOpenAdd(true)
        }
      />

      <PaymentsTable
        payments={
          paginatedPayments
        }
        onView={
          setSelectedInvoice
        }
        onEdit={setEditInvoice}
        onDelete={
          setDeleteInvoice
        }
      />

      <PaymentPagination
        currentPage={
          currentPage
        }
        totalPages={
          totalPages
        }
        setCurrentPage={
          setCurrentPage
        }
        totalItems={
          filteredPayments.length
        }
      />

      <AddInvoiceModal
        open={openAdd}
        onClose={() =>
          setOpenAdd(false)
        }
        onSave={
          handleAddInvoice
        }
      />

      <EditInvoiceModal
        invoice={editInvoice}
        onClose={() =>
          setEditInvoice(null)
        }
        onSave={
          handleUpdateInvoice
        }
      />

      <DeleteInvoiceModal
        invoice={
          deleteInvoice
        }
        onClose={() =>
          setDeleteInvoice(null)
        }
        onDelete={
          handleDeleteInvoice
        }
      />

      <PaymentDetailsModal
        invoice={
          selectedInvoice
        }
        onClose={() =>
          setSelectedInvoice(
            null
          )
        }
      />
    </section>
  );
}