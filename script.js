const API_URL = "https://webnode-40el.onrender.com/data";

// Configurar las gráficas
const charts = {
  tempChart: crearGrafica("tempChart", "Temperatura (°C)"),
  humChart: crearGrafica("humChart", "Humedad (%)"),
  lightChart: crearGrafica("lightChart", "Luz (LDR)")
};

function crearGrafica(id, label) {
  const ctx = document.getElementById(id).getContext("2d");
  return new Chart(ctx, {
    type: "line",
    data: {
      labels: [],
      datasets: [{
        label: label,
        data: [],
        borderColor: "#0078ff",
        borderWidth: 2,
        pointRadius: 0
      }]
    },
    options: {
      responsive: true,
      scales: { x: { display: false } }
    }
  });
}

async function obtenerDatos() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    if (data.length === 0) return;

    const ultimo = data[0];

    // Mostrar valores actuales
    document.getElementById("tempValue").textContent = ultimo.temperature + " °C";
    document.getElementById("humValue").textContent = ultimo.humidity + " %";
    document.getElementById("lightValue").textContent = ultimo.light;

    const flameEl = document.getElementById("flameState");
    flameEl.innerHTML = ultimo.led_state
      ? "🔥 <span class='alert'>FLAMA DETECTADA</span>"
      : "<span class='ok'>No hay fuego</span>";

    // Agregar datos a las gráficas
    agregarDato(charts.tempChart, ultimo.temperature);
    agregarDato(charts.humChart, ultimo.humidity);
    agregarDato(charts.lightChart, ultimo.light);

    document.getElementById("updateText").textContent =
      "Última actualización: " + new Date(ultimo.timestamp).toLocaleTimeString();

  } catch (error) {
    console.log(error);
    document.getElementById("updateText").textContent = "Error obteniendo datos";
  }
}

function agregarDato(chart, valor) {
  if (chart.data.labels.length > 20) {
    chart.data.labels.shift();
    chart.data.datasets[0].data.shift();
  }
  chart.data.labels.push("");
  chart.data.datasets[0].data.push(valor);
  chart.update();
}

// Actualiza cada 3 segundos
setInterval(obtenerDatos, 3000);
obtenerDatos();