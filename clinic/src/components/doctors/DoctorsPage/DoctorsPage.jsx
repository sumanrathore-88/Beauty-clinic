"use client";

import { useEffect, useMemo, useState } from "react";

import DoctorToolbar from "../DoctorToolbar/DoctorToolbar";
import DoctorGrid from "../DoctorGrid/DoctorGrid";
import DoctorPagination from "../DoctorPagination/DoctorPagination";

import AddDoctorModal from "../AddDoctorModal/AddDoctorModal";
import EditDoctorModal from "../EditDoctorModal/EditDoctorModal";
import DeleteDoctorModal from "../DeleteDoctorModal/DeleteDoctorModal";

import doctorsData from "../doctorsData";

import styles from "./DoctorsPage.module.scss";

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState(doctorsData);

  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("rating");

  const [openAdd, setOpenAdd] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [deletingDoctor, setDeletingDoctor] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const doctorsPerPage = 8;

  const filteredDoctors = useMemo(() => {
    let result = [...doctors];

    if (search.trim()) {
      const keyword = search.toLowerCase();

      result = result.filter(
        (doctor) =>
          doctor.name.toLowerCase().includes(keyword) ||
          doctor.email.toLowerCase().includes(keyword) ||
          doctor.specialization
            .toLowerCase()
            .includes(keyword)
      );
    }

    if (specialization !== "All") {
      result = result.filter(
        (doctor) =>
          doctor.specialization === specialization
      );
    }

    if (status !== "All") {
      result = result.filter(
        (doctor) => doctor.status === status
      );
    }

    switch (sort) {
      case "name":
        result.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      case "rating":
      default:
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [
    doctors,
    search,
    specialization,
    status,
    sort,
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, specialization, status, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDoctors.length / doctorsPerPage)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const displayedDoctors = filteredDoctors.slice(
    (currentPage - 1) * doctorsPerPage,
    currentPage * doctorsPerPage
  );

  const handleAddDoctor = (doctor) => {
    setDoctors((prev) => [doctor, ...prev]);
    setOpenAdd(false);
    setCurrentPage(1);
  };

  const handleUpdateDoctor = (updatedDoctor) => {
    setDoctors((prev) =>
      prev.map((doctor) =>
        doctor.id === updatedDoctor.id
          ? updatedDoctor
          : doctor
      )
    );

    setEditingDoctor(null);
  };

  const handleDeleteDoctor = () => {
    if (!deletingDoctor) return;

    setDoctors((prev) =>
      prev.filter(
        (doctor) => doctor.id !== deletingDoctor.id
      )
    );

    setDeletingDoctor(null);
  };

  return (
    <section className={styles.page}>
      <DoctorToolbar
        onAdd={() => setOpenAdd(true)}
        search={search}
        setSearch={setSearch}
        specialization={specialization}
        setSpecialization={setSpecialization}
        status={status}
        setStatus={setStatus}
        sort={sort}
        setSort={setSort}
      />

      <DoctorGrid
        doctors={displayedDoctors}
        onEdit={setEditingDoctor}
        onDelete={setDeletingDoctor}
      />

      <DoctorPagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        totalDoctors={filteredDoctors.length}
      />

      <AddDoctorModal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={handleAddDoctor}
      />

      <EditDoctorModal
        doctor={editingDoctor}
        onClose={() => setEditingDoctor(null)}
        onSave={handleUpdateDoctor}
      />

      <DeleteDoctorModal
        doctor={deletingDoctor}
        onClose={() => setDeletingDoctor(null)}
        onDelete={handleDeleteDoctor}
      />
    </section>
  );
}