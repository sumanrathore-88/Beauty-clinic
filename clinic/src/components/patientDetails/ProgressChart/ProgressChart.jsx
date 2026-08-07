"use client";

import dynamic from "next/dynamic";

import styles from "./ProgressChart.module.scss";

const Chart = dynamic(
  () => import("react-apexcharts"),
  { ssr: false }
);

export default function ProgressChart() {
  const options = {
    chart: {
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },

    stroke: {
      curve: "smooth",
      width: 3,
    },

    colors: ["#5FC4B8"],

    dataLabels: {
      enabled: false,
    },

    grid: {
      borderColor: "#edf1f4",
    },

    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
      ],
    },

    yaxis: {
      min: 0,
      max: 100,
    },

    legend: {
      show: false,
    },
  };

  const series = [
    {
      name: "Recovery",
      data: [20, 35, 48, 62, 78, 92],
    },
  ];

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Recovery Progress</h3>

        <span>Last 6 Months</span>
      </div>

      <Chart
        options={options}
        series={series}
        type="line"
        height={280}
      />
    </section>
  );
}