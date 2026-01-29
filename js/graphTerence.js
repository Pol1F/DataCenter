// Chart JS

// -------- Graphique Terence ---------

Chart.defaults.color = "#ffffff";
Chart.defaults.borderColor = "#242423";

const ctx3 = document.querySelector("#chart2");

const chart2 = new Chart(ctx3, {
  type: "line",
  data: data,
  options: {
    maintainAspectRatio: false,
    scales: {
      x: {
        title: {
          display: true,
          text: "Année",
        },
        grid: {
          display: true,
        },
      },
      y: {
        title: {
          display: true,
          text: "Consommation électrique (en GWh)",
        },
      },
    },
    plugins: {
      title: {
        display: true,
        text: "Consommation électrique des centres de données en France",
      },
    },
  },
});
