"use client";

import dynamic from "next/dynamic";

const Chart = dynamic(
  () => import("react-apexcharts"),
  { ssr: false }
);

export default function PatientOverviewChart() {
  const options = {
    chart: {
      sparkline: {
        enabled: true,
      },
    },

    stroke: {
      lineCap: "round",
    },

    colors: [
      "#FFD3C8",
      "#DFF5EB",
      "#F5F5F5",
    ],

    labels: [
      "New Patient",
      "Treatment",
      "Recovered",
    ],

    legend: {
      show: false,
    },

    plotOptions: {
      radialBar: {
        hollow: {
          size: "35%",
        },

        track: {
          background: "#F5F5F5",
        },

        dataLabels: {
          show: false,
        },
      },
    },
  };

  const series = [45, 30, 25];

  return (
    <Chart
      options={options}
      series={series}
      type="radialBar"
      height={240}
    />
  );
}