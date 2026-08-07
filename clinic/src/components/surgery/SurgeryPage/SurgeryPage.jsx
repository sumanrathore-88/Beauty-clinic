"use client";

import { useMemo, useState } from "react";

import SurgeryHeader from "../SurgeryHeader/SurgeryHeader";
import CategoryFilter from "../CategoryFilter/CategoryFilter";
import SurgeryCalendar from "../SurgeryCalendar/SurgeryCalendar";

import surgeryData from "../surgeryData";

import styles from "./SurgeryPage.module.scss";

export default function SurgeryPage() {
  const [room, setRoom] =
    useState("Rooms");

  const [doctor, setDoctor] =
    useState("Doctors");

  const [
    selectedCategories,
    setSelectedCategories,
  ] = useState([
    "Dermatology",
    "Body Contouring",
    "Laser Treatments",
    "Aesthetic Medicine",
    "Plastic Surgery",
  ]);

  const filteredSurgeries =
    useMemo(() => {
      return surgeryData.filter(
        (item) => {
          const roomMatch =
            room === "Rooms" ||
            item.room === room;

          const doctorMatch =
            doctor === "Doctors" ||
            item.doctor === doctor;

          const categoryMatch =
            selectedCategories.includes(
              item.category
            );

          return (
            roomMatch &&
            doctorMatch &&
            categoryMatch
          );
        }
      );
    }, [
      room,
      doctor,
      selectedCategories,
    ]);

  return (
    <section className={styles.page}>
      <SurgeryHeader
        room={room}
        setRoom={setRoom}
        doctor={doctor}
        setDoctor={setDoctor}
      />

      <CategoryFilter
        selectedCategories={
          selectedCategories
        }
        setSelectedCategories={
          setSelectedCategories
        }
      />

      <SurgeryCalendar
        surgeries={
          filteredSurgeries
        }
      />
    </section>
  );
}