"use client";

import PatientDetailsHeader from "../PatientDetailsHeader/PatientDetailsHeader";

import PatientProfile from "../PatientProfile/PatientProfile";
import PersonalInformation from "../PersonalInformation/PersonalInformation";
import MedicalInformation from "../MedicalInfo/MedicalInformation";

import TreatmentCard from "../TreatmentCard/TreatmentCard";
import AppointmentHistory from "../AppointmentHistory/AppointmentHistory";

import AssignedDoctor from "../AssignedDoctor/AssignedDoctor";
import HealthReport from "../HealthReport/HealthReport";
import BillingHistory from "../BillingHistory/BillingHistory";
import ProgressChart from "../ProgressChart/ProgressChart";
import NotesCard from "../NotesCard/NotesCard";

import styles from "./PatientDetailsPage.module.scss";

export default function PatientDetailsPage({
  patientId,
}) {
  return (
    <section className={styles.page}>
      <PatientDetailsHeader patientId={patientId} />

      <div className={styles.layout}>
        {/* Left Sidebar */}
        <aside className={styles.leftColumn}>
          <PatientProfile />

          <PersonalInformation />

          <MedicalInformation />
        </aside>

        {/* Center Content */}
        <main className={styles.centerColumn}>
          <TreatmentCard />

          <AppointmentHistory />
        </main>

        {/* Right Sidebar */}
        <aside className={styles.rightColumn}>
          <AssignedDoctor />

          <HealthReport />

          <BillingHistory />

          <ProgressChart />

          <NotesCard />
        </aside>
      </div>
    </section>
  );
}