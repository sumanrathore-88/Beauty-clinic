"use client";

import { useMemo, useState } from "react";

import TreatmentsHeader from "../TreatmentsHeader/TreatmentsHeader";
import TreatmentsToolbar from "../TreatmentsToolbar/TreatmentsToolbar";
import TreatmentGrid from "../TreatmentGrid/TreatmentGrid";
import TreatmentPagination from "../TreatmentPagination/TreatmentPagination";

import AddTreatmentModal from "../AddTreatmentModal/AddTreatmentModal";
import EditTreatmentModal from "../EditTreatmentModal/EditTreatmentModal";
import DeleteTreatmentModal from "../DeleteTreatmentModal/DeleteTreatmentModal";

import treatmentsData from "../treatmentsData";

import styles from "./TreatmentsPage.module.scss";

export default function TreatmentsPage() {
  const [treatments, setTreatments] = useState(treatmentsData);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Treatments");
  const [sort, setSort] = useState("Treatment");

  const [currentPage, setCurrentPage] = useState(1);

  const [openAdd, setOpenAdd] = useState(false);
  const [editingTreatment, setEditingTreatment] = useState(null);
  const [deletingTreatment, setDeletingTreatment] = useState(null);

  const treatmentsPerPage = 9;

  const filteredTreatments = useMemo(() => {
    let data = [...treatments];

    // Search
    if (search.trim()) {
      data = data.filter(
        (item) =>
          item.name
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          item.description
            .toLowerCase()
            .includes(search.toLowerCase())
      );
    }

    // Category
    if (category !== "All Treatments") {
      data = data.filter(
        (item) => item.category === category
      );
    }

    // Sort
    switch (sort) {
      case "Price":
        data.sort((a, b) => a.price - b.price);
        break;

      case "Rating":
        data.sort((a, b) => b.rating - a.rating);
        break;

      case "Treatment":
      default:
        data.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;
    }

    return data;
  }, [treatments, search, category, sort]);

  const totalPages = Math.ceil(
    filteredTreatments.length / treatmentsPerPage
  );

  const displayedTreatments = filteredTreatments.slice(
    (currentPage - 1) * treatmentsPerPage,
    currentPage * treatmentsPerPage
  );

  const handleAddTreatment = (treatment) => {
    setTreatments((prev) => [
      treatment,
      ...prev,
    ]);

    setOpenAdd(false);
  };

  const handleUpdateTreatment = (
    updatedTreatment
  ) => {
    setTreatments((prev) =>
      prev.map((item) =>
        item.id === updatedTreatment.id
          ? updatedTreatment
          : item
      )
    );

    setEditingTreatment(null);
  };

  const handleDeleteTreatment = () => {
    setTreatments((prev) =>
      prev.filter(
        (item) =>
          item.id !== deletingTreatment.id
      )
    );

    setDeletingTreatment(null);
  };

  return (
    <section className={styles.page}>
      <TreatmentsHeader />

      <TreatmentsToolbar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        onAdd={() => setOpenAdd(true)}
      />

      <TreatmentGrid
        treatments={displayedTreatments}
        onEdit={setEditingTreatment}
        onDelete={setDeletingTreatment}
      />

      <TreatmentPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      <AddTreatmentModal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={handleAddTreatment}
      />

      <EditTreatmentModal
        treatment={editingTreatment}
        onClose={() =>
          setEditingTreatment(null)
        }
        onSave={handleUpdateTreatment}
      />

      <DeleteTreatmentModal
        treatment={deletingTreatment}
        onClose={() =>
          setDeletingTreatment(null)
        }
        onDelete={handleDeleteTreatment}
      />
    </section>
  );
}