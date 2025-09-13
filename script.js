// Date/time updating
const dateEl = document.getElementById('currentDateTime');
function updateDate() {
  dateEl.textContent = new Date().toLocaleString();
}
updateDate();
setInterval(updateDate, 60000);

// Navigation toggle logic
const navButtons = document.querySelectorAll('nav.sidebar button.nav-btn');
const sections = document.querySelectorAll('main.main-content section.panel');

let weatherChartInitialized = false;
let weatherChart = null;

navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    navButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.getAttribute('data-target');
    sections.forEach(section => {
      if (section.id === target) {
        section.classList.remove('hidden');
        // Initialize weather chart on demand
        if (target === 'weather' && !weatherChartInitialized) {
          const weatherCtx = document.getElementById('weatherChart').getContext('2d');
          const weatherData = {
            labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            datasets: [
              {
                type: 'bar',
                label: 'Rain (mm)',
                data: [0, 5, 0, 0, 8, 0, 0],
                backgroundColor: 'rgba(54,162,235,0.5)',
                yAxisID: 'y1',
              },
              {
                type: 'line',
                label: 'Temperature (°C)',
                data: [27, 29, 30, 28, 26, 25, 27],
                borderColor: '#e76f51',
                backgroundColor: '#f4a261',
                yAxisID: 'y',
                tension: 0.3,
                fill: false,
                pointRadius: 5,
              }
            ]
          };
          weatherChart = new Chart(weatherCtx, {
            data: weatherData,
            options: {
              responsive: true,
              scales: {
                y: {
                  type: 'linear',
                  position: 'left',
                  min: 0,
                  max: 40,
                  title: { display: true, text: 'Temperature (°C)' }
                },
                y1: {
                  type: 'linear',
                  position: 'right',
                  min: 0,
                  max: 10,
                  grid: { drawOnChartArea: false },
                  title: { display: true, text: 'Rain (mm)' }
                }
              }
            }
          });
          weatherChartInitialized = true;
        }
      } else {
        section.classList.add('hidden');
      }
    });
  });
});

// Alert close button functionality
document.getElementById('closeIrrigationAlert').addEventListener('click', () => {
  document.getElementById('irrigationAlert').style.display = 'none';
});

// AI Advice data
const irrigationAdviceEl = document.getElementById('irrigationAdvice');
const fertilizerAdviceEl = document.getElementById('fertilizerAdvice');
const soilMoistureVal = 28;
const rainHoursVal = 2;
const nitrogenLevel = 40;

function irrigationAdvice(soil, rainHrs) {
  if (soil < 30 && rainHrs > 2) {
    return "Irrigation recommended soon.";
  } else if (rainHrs <= 2) {
    return "Irrigation postponed due to upcoming rain.";
  }
  return "Soil moisture levels are healthy.";
}
irrigationAdviceEl.textContent = irrigationAdvice(soilMoistureVal, rainHoursVal);

function fertilizerAdvice(nitrogen) {
  return nitrogen < 50
    ? "Nitrogen level low. Add 5kg urea per acre in next 3 days."
    : "Nitrogen levels sufficient.";
}
fertilizerAdviceEl.textContent = fertilizerAdvice(nitrogenLevel);

// Chart.js chart configurations
const soilMoistureCtx = document.getElementById('soilMoistureChart').getContext('2d');
const soilMoistureChart = new Chart(soilMoistureCtx, {
  type: 'doughnut',
  data: {
    labels: ['Moisture', 'Remaining'],
    datasets: [{
      data: [soilMoistureVal, 100 - soilMoistureVal],
      backgroundColor: ['#2a9d8f', '#d1d5db'],
      borderWidth: 0,
    }]
  },
  options: {
    cutout: '70%',
    responsive: true,
    plugins: {legend: {display: false}},
  }
});

const temperatureCtx = document.getElementById('temperatureChart').getContext('2d');
const temperatureChart = new Chart(temperatureCtx, {
  type: 'bar',
  data: {
    labels: ['Temperature °C'],
    datasets: [{
      label: 'Temperature',
      data: [30],
      backgroundColor: '#e76f51',
    }],
  },
  options: {
    scales: {
      y: {min: 0, max: 50}
    },
    responsive: true,
    plugins: {legend: {display: false}},
  }
});

const humidityCtx = document.getElementById('humidityChart').getContext('2d');
const humidityChart = new Chart(humidityCtx, {
  type: 'line',
  data: {
    labels: ['6AM', '9AM', '12PM', '3PM', '6PM', '9PM'],
    datasets: [{
      label: 'Humidity %',
      data: [50, 55, 60, 58, 52, 50],
      fill: true,
      backgroundColor: 'rgba(42,157,143,0.3)',
      borderColor: '#2a9d8f',
      tension: 0.4,
    }],
  },
  options: {
    responsive: true,
    plugins: {legend: {display: false}},
    scales: {
      y: {min: 0, max: 100}
    }
  }
});

// Yield Progress Chart
const yieldCtx = document.getElementById('yieldChart').getContext('2d');
const yieldChart = new Chart(yieldCtx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{
      label: 'Actual Crop Growth (%)',
      data: [20, 35, 50, 55, 60, 63, 65],
      fill: false,
      borderColor: '#2a9d8f',
      tension: 0.3,
      pointRadius: 5,
    },{
      label: 'Expected Growth (%)',
      data: [22, 38, 54, 58, 65, 70, 80],
      fill: false,
      borderColor: '#e76f51',
      borderDash: [6, 4],
      tension: 0.3,
      pointRadius: 0,
    }],
  },
  options: {
    responsive: true,
    plugins: {legend: {position: 'top'}},
    scales: { y: {min: 0, max: 100} }
  }
});

// Cost Savings Chart - Horizontal Bar
const costCtx = document.getElementById('costSavingsChart').getContext('2d');
const costSavingsChart = new Chart(costCtx, {
  type: 'bar',
  data: {
    labels: ['Water', 'Fertilizer', 'Labor'],
    datasets: [{
      label: 'Cost Savings (%)',
      data: [40, 35, 50],
      backgroundColor: [
        '#2a9d8f',
        '#e9c46a',
        '#f4a261'
      ],
      borderRadius: 6,
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    scales: {
      x: {min: 0, max: 100, title: {display: true, text: "% Savings"}}
    },
    plugins: {legend: {display: false}}
  }
});
