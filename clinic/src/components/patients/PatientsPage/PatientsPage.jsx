"use client";

import { useMemo, useState } from "react";

import PatientsToolbar from "../PatientsToolbar/PatientsToolbar";
import PatientsTable from "../PatientsTable/PatientsTable";
import PatientsPagination from "../PatientsPagination/PatientsPagination";

import AddPatientModal from "../AddPatientModal/AddPatientModal";
import EditPatientModal from "../EditPatientModal/EditPatientModal";
import DeletePatientModal from "../DeletePatientModal/DeletePatientModal";

import patientsData from "../patientsData";

import styles from "./PatientsPage.module.scss";

export default function PatientsPage() {
  const [patients, setPatients] = useState(patientsData);

  const [search, setSearch] = useState("");
  const [doctor, setDoctor] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("name");

  const [currentPage, setCurrentPage] = useState(1);

  const [openAdd, setOpenAdd] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [deletingPatient, setDeletingPatient] = useState(null);

  const patientsPerPage = 10;

  const filteredPatients = useMemo(() => {
    let data = [...patients];

    if (search.trim()) {
      data = data.filter(
        (item) =>
          item.name
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          item.id
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          item.email
            .toLowerCase()
            .includes(search.toLowerCase())
      );
    }

    if (doctor !== "All") {
      data = data.filter(
        (item) => item.doctor === doctor
      );
    }

    if (status !== "All") {
      data = data.filter(
        (item) => item.status === status
      );
    }

    switch (sort) {
      case "name":
        data.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      case "newest":
        data.sort(
          (a, b) =>
            new Date(b.date) - new Date(a.date)
        );
        break;

      case "oldest":
        data.sort(
          (a, b) =>
            new Date(a.date) - new Date(b.date)
        );
        break;

      default:
        break;
    }

    return data;
  }, [patients, search, doctor, status, sort]);

  const totalPages = Math.ceil(
    filteredPatients.length / patientsPerPage
  );

  const displayedPatients = filteredPatients.slice(
    (currentPage - 1) * patientsPerPage,
    currentPage * patientsPerPage
  );

  const handleAddPatient = (patient) => {
    setPatients((prev) => [patient, ...prev]);
    setOpenAdd(false);
  };

  const handleUpdatePatient = (updatedPatient) => {
    setPatients((prev) =>
      prev.map((item) =>
        item.id === updatedPatient.id
          ? updatedPatient
          : item
      )
    );

    setEditingPatient(null);
  };

  const handleDeletePatient = () => {
    setPatients((prev) =>
      prev.filter(
        (item) =>
          item.id !== deletingPatient.id
      )
    );

    setDeletingPatient(null);
  };

  return (
    <section className={styles.page}>
      <PatientsToolbar
        search={search}
        setSearch={setSearch}
        doctor={doctor}
        setDoctor={setDoctor}
        status={status}
        setStatus={setStatus}
        sort={sort}
        setSort={setSort}
        onAdd={() => setOpenAdd(true)}
      />

      <PatientsTable
        patients={displayedPatients}
        onEdit={setEditingPatient}
        onDelete={setDeletingPatient}
      />

      <PatientsPagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        totalPatients={filteredPatients.length}
      />

      <AddPatientModal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={handleAddPatient}
      />

      <EditPatientModal
        patient={editingPatient}
        onClose={() => setEditingPatient(null)}
        onSave={handleUpdatePatient}
      />

      <DeletePatientModal
        patient={deletingPatient}
        onClose={() => setDeletingPatient(null)}
        onDelete={handleDeletePatient}
      />
    </section>
  );
}