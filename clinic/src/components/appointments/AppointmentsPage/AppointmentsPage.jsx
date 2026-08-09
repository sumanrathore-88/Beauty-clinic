"use client";

import { useState } from "react";

import AppointmentHeader from "../AppointmentHeader/AppointmentHeader";
import Calendar from "../Calendar/Calendar";

import SummaryCards from "../SummaryCards/SummaryCards";
import OngoingAppointment from "../OngoingAppointment/OngoingAppointment";
import UpcomingAppointments from "../UpcomingAppointments/UpcomingAppointments";

import calendarData from "../calendarData";
import summaryData from "../summaryData";
import ongoingAppointment from "../appointmentsData";
import upcomingAppointments from "../upcomingAppointments";

import styles from "./AppointmentsPage.module.scss";

export default function AppointmentsPage() {
  const [appointments] = useState(calendarData);

  const [search, setSearch] = useState("");

  const [doctor, setDoctor] =
    useState("All Doctors");

  const filteredAppointments =
    appointments.filter((item) => {
      const keyword =
        search.toLowerCase();

      const matchesSearch =
        item.patient
          .toLowerCase()
          .includes(keyword) ||
        item.treatment
          .toLowerCase()
          .includes(keyword);

      const matchesDoctor =
        doctor === "All Doctors" ||
        item.doctor === doctor;

      return (
        matchesSearch &&
        matchesDoctor
      );
    });

  return (
    <section className={styles.page}>
      <div className={styles.left}>
        <AppointmentHeader
          search={search}
          setSearch={setSearch}
          doctor={doctor}
          setDoctor={setDoctor}
        />

        <Calendar
          appointments={
            filteredAppointments
          }
        />
      </div>

      <aside className={styles.right}>
        <SummaryCards
          cards={summaryData}
        />

        <OngoingAppointment
          appointment={
            ongoingAppointment
          }
        />

        <UpcomingAppointments
          appointments={
            upcomingAppointments
          }
        />
      </aside>
    </section>
  );
}