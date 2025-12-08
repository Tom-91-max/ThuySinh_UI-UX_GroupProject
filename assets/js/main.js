//main.js
document.addEventListener('DOMContentLoaded', () => {
  setupTabs();
  setupModals();
  setupWaterLogFormToggle();
  initWaterCharts();
});

// ----- Tabs (Plants / Water Logs & Charts) -----
function setupTabs() {
  const tabContainers = document.querySelectorAll('[data-tabs]');
  tabContainers.forEach(container => {
    const tabs = container.querySelectorAll('.tab');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetSelector = tab.dataset.tabTarget;
        if (!targetSelector) return;

        const card = container.closest('.card');
        const panes = card ? card.querySelectorAll('.tab-pane') : document.querySelectorAll('.tab-pane');
        const targetPane = document.querySelector(targetSelector);

        tabs.forEach(t => t.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        if (targetPane) targetPane.classList.add('active');
      });
    });
  });
}

// ----- Modal Add Plant -----
function setupModals() {
  const openButtons = document.querySelectorAll('[data-open-modal]');
  const closeButtons = document.querySelectorAll('[data-close-modal]');

  openButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-open-modal');
      const modal = document.getElementById(modalId);
      if (modal) modal.setAttribute('aria-hidden', 'false');
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (modal) modal.setAttribute('aria-hidden', 'true');
    });
  });
}

// ----- Toggle form Add Water Log (trong Tank Detail) -----
function setupWaterLogFormToggle() {
  const toggles = document.querySelectorAll('[data-toggle="water-log-form"]');
  const form = document.querySelector('[data-water-log-form]');
  if (!form) return;

  if (toggles.length) {
    toggles.forEach(btn => {
      btn.addEventListener('click', () => {
        const hidden = form.hasAttribute('hidden');
        if (hidden) {
          form.removeAttribute('hidden');
        } else {
          form.setAttribute('hidden', '');
        }
      });
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    // Sau này gắn API, giờ demo
    alert('Water log saved (demo only).');
    form.reset();

    if (toggles.length) {
      form.setAttribute('hidden', '');
    }
  });
}

// ----- Chart.js demo cho pH & Temperature -----
function initWaterCharts() {
  if (typeof Chart === 'undefined') {
    // Chưa load Chart.js thì bỏ qua
    return;
  }

  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const phCanvas = document.getElementById('chartPh');
  if (phCanvas) {
    new Chart(phCanvas.getContext('2d'), {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'pH',
          data: [6.6, 6.7, 6.8, 6.7, 6.6, 6.65, 6.7],
          tension: 0.3,
          fill: false
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: false }
        }
      }
    });
  }

  const tempCanvas = document.getElementById('chartTemp');
  if (tempCanvas) {
    new Chart(tempCanvas.getContext('2d'), {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Temperature (°C)',
          data: [24.0, 24.2, 24.5, 24.1, 24.3, 24.4, 24.5],
          tension: 0.3,
          fill: false
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } }
      }
    });
  }
}
