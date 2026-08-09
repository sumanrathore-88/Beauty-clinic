"use client";

import dynamic from "next/dynamic";

import revenueChartOptions, {
  revenueSeries,
} from "./revenueChartOptions";

import styles from "./RevenueChart.module.scss";

const Chart = dynamic(
  () => import("react-apexcharts"),
  {
    ssr: false,
  }
);

export default function RevenueChart() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3>Revenue</h3>

          <p>Monthly Income Overview</p>
        </div>

        <select className={styles.yearSelect}>
          <option value="2027">2027</option>
          <option value="2028">2028</option>
        </select>
      </div>

      <div className={styles.chart}>
        <Chart
          options={revenueChartOptions}
          series={revenueSeries}
          type="line"
          height={320}
        />
      </div>
    </section>
  );
}