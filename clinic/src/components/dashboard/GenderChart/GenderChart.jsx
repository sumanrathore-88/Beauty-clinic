"use client";

import dynamic from "next/dynamic";

import genderData from "./genderData";
import genderChartOptions, {
  genderSeries,
} from "./genderChartOptions";

import styles from "./GenderChart.module.scss";

const Chart = dynamic(
  () => import("react-apexcharts"),
  {
    ssr: false,
  }
);

export default function GenderChart() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Patients by Gender</h3>
      </div>

      <div className={styles.chart}>
        <Chart
          options={genderChartOptions}
          series={genderSeries}
          type="donut"
          height={250}
        />

        <div className={styles.total}>
          <h2>{genderData.total}</h2>
          <span>Patients</span>
        </div>
      </div>

      <div className={styles.legend}>
        <div className={styles.item}>
          <span className={`${styles.dot} ${styles.male}`} />

          <div>
            <h4>Male</h4>
            <p>{genderData.male.count} Patients</p>
          </div>

          <strong>{genderData.male.percentage}%</strong>
        </div>

        <div className={styles.item}>
          <span className={`${styles.dot} ${styles.female}`} />

          <div>
            <h4>Female</h4>
            <p>{genderData.female.count} Patients</p>
          </div>

          <strong>{genderData.female.percentage}%</strong>
        </div>
      </div>
    </section>
  );
}