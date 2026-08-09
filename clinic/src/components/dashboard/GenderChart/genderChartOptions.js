export const genderSeries = [165, 150];

const genderChartOptions = {
  chart: {
    type: "donut",
    toolbar: {
      show: false,
    },
  },

  labels: ["Male", "Female"],

  colors: ["#5FC4B8", "#FFD8C2"],

  dataLabels: {
    enabled: false,
  },

  legend: {
    show: false,
  },

  stroke: {
    width: 0,
  },

  plotOptions: {
    pie: {
      donut: {
        size: "72%",
      },
    },
  },
};

export default genderChartOptions;