"use client";

import DoctorDetailsHeader from "../DoctorDetailsHeader/DoctorDetailsHeader";

import DoctorProfile from "../DoctorProfile/DoctorProfile";
import ContactCard from "../ContactCard/ContactCard";
import ExperienceCard from "../ExperienceCard/ExperienceCard";

import StatisticsCards from "../StatisticsCards/StatisticsCards";
import ScheduleCard from "../ScheduleCard/ScheduleCard";
import PatientTable from "../PatientTable/PatientTable";
import ReviewsSection from "../ReviewsSection/ReviewsSection";

import NotesCard from "../NotesCard/NotesCard";
import UpcomingAppointments from "../UpcomingAppointments/UpcomingAppointments";
import PerformanceCard from "../PerformanceCard/PerformanceCard";

import styles from "./DoctorDetailsPage.module.scss";

export default function DoctorDetailsPage({ doctorId }) {
  return (
    <section className={styles.page}>
      {/* Header */}
      <DoctorDetailsHeader doctorId={doctorId} />

      {/* Main Layout */}
      <div className={styles.layout}>
        {/* Left Sidebar */}
        <aside className={styles.leftColumn}>
          <DoctorProfile doctorId={doctorId} />

          <ContactCard doctorId={doctorId} />

          <ExperienceCard doctorId={doctorId} />
        </aside>

        {/* Center Content */}
        <main className={styles.centerColumn}>
          <StatisticsCards doctorId={doctorId} />

          <ScheduleCard doctorId={doctorId} />

          <PatientTable doctorId={doctorId} />

          <ReviewsSection doctorId={doctorId} />
        </main>

        {/* Right Sidebar */}
        <aside className={styles.rightColumn}>
          <NotesCard doctorId={doctorId} />

          <UpcomingAppointments doctorId={doctorId} />

          <PerformanceCard doctorId={doctorId} />
        </aside>
      </div>
    </section>
  );
}