// Data for Data Centers (Estimated values for 2025)
const dataCenters = {
    India: { energy: 120, water: 30 },
    USA: { energy: 450, water: 100 },
    China: { energy: 500, water: 120 },
    Germany: { energy: 200, water: 50 },
    Japan: { energy: 180, water: 45 }
};

let energyChart;
let waterChart;

function showData() {
    const country = document.getElementById("search").value;

    if (!dataCenters[country]) {
        alert("Please enter a valid country name (India, USA, China, Germany, Japan)");
        return;
    }

    const energy = dataCenters[country].energy;
    const water = dataCenters[country].water; 
    // Update cards
document.getElementById("energyCard").innerText =
    `⚡ Energy Usage: ${energy} TWh`;

document.getElementById("waterCard").innerText =
    `💧 Water Usage: ${water} Billion Litres`;

// Destroy old charts
if (energyChart) energyChart.destroy();
if (waterChart) waterChart.destroy();



    // Destroy old charts if already created
    if (energyChart) energyChart.destroy();
    if (waterChart) waterChart.destroy();

    // Energy Chart
     // Energy Chart (Red Glow Line)
const energyCtx = document.getElementById("energyChart").getContext("2d");

const energyGradient = energyCtx.createLinearGradient(0, 0, 0, 300);
energyGradient.addColorStop(0, "rgba(231, 76, 60, 0.6)");
energyGradient.addColorStop(1, "rgba(231, 76, 60, 0.05)");

energyChart = new Chart(energyCtx, {
    type: "line",
    data: {
        labels: ["Energy Usage"],
        datasets: [{
            label: country,
            data: [energy],
            borderColor: "#e74c3c",
            backgroundColor: energyGradient,
            fill: true,
            tension: 0.45,
            pointRadius: 5,
            pointBackgroundColor: "#e74c3c"
        }]
    },
    options: {
        plugins: {
            legend: { display: true }
        },
        scales: {
            x: { grid: { display: false } },
            y: { grid: { color: "#eee" } }
        }
    }
});


    // Water Chart
     // Water Chart (Blue Glow Line)
const waterCtx = document.getElementById("waterChart").getContext("2d");

const waterGradient = waterCtx.createLinearGradient(0, 0, 0, 300);
waterGradient.addColorStop(0, "rgba(52, 152, 219, 0.6)");
waterGradient.addColorStop(1, "rgba(52, 152, 219, 0.05)");

waterChart = new Chart(waterCtx, {
    type: "line",
    data: {
        labels: ["Water Usage"],
        datasets: [{
            label: country,
            data: [water],
            borderColor: "#3498db",
            backgroundColor: waterGradient,
            fill: true,
            tension: 0.45,
            pointRadius: 5,
            pointBackgroundColor: "#3498db"
        }]
    },
    options: {
        plugins: {
            legend: { display: true }
        },
        scales: {
            x: { grid: { display: false } },
            y: { grid: { color: "#eee" } }
        }
    }
});
}
// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

