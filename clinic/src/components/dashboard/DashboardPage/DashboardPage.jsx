import StatsSection from "../StatsSection/StatsSection";
import RevenueChart from "../RevenueChart/RevenueChart";
import PatientOverview from "../PatientOverview/PatientOverview";
import CalendarWidget from "../CalendarWidget/CalendarWidget";
import SurgerySchedule from "../SurgerySchedule/SurgerySchedule";
import GenderChart from "../GenderChart/GenderChart";
import TreatmentChart from "../TreatmentChart/TreatmentChart";
import PatientStatus from "../PatientStatus/PatientStatus";
import PopularTreatments from "../PopularTreatments/PopularTreatments";
import RecentActivity from "../RecentActivity/RecentActivity";

import styles from "./DashboardPage.module.scss";

export default function DashboardPage() {
  return (
    <div className={styles.dashboard}>
      <section className={styles.left}>
        <StatsSection />
        <RevenueChart />
        <GenderChart />
        <PatientStatus />
      </section>

      <section className={styles.middle}>
        <PatientOverview />
        <TreatmentChart />
        <PopularTreatments />
      </section>

      <aside className={styles.right}>
        <CalendarWidget />
        <SurgerySchedule />
        <RecentActivity />
      </aside>
    </div>
  );
}