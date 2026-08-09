import revenueData from "./revenueData";

const revenueChartOptions = {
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
    width: [3, 2, 2],
    dashArray: [0, 0, 6],
  },

  colors: [
    "#BFEAD9",
    "#FFD3C8",
    "#777777",
  ],

  markers: {
    size: 0,
  },

  grid: {
    borderColor: "#F1F1F1",
    strokeDashArray: 4,
  },

  legend: {
    position: "top",
    horizontalAlign: "left",
  },

  xaxis: {
    categories: revenueData.categories,
  },

  yaxis: {
    min: 0,
    max: 8000,
    tickAmount: 4,
  },

  tooltip: {
    y: {
      formatter: (val) => `$${val.toLocaleString()}`,
    },
  },
};

export const revenueSeries = [
  {
    name: "Income",
    data: revenueData.income,
  },
  {
    name: "Expenses",
    data: revenueData.expenses,
  },
  {
    name: "Net Profit",
    data: revenueData.profit,
  },
];

export default revenueChartOptions;