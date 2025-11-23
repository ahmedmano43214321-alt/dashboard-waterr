    const ctx = document.getElementById('chart');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Sep 20','Sep 21','Sep 22','Sep 23','Sep 24'],
        datasets: [
          { label: 'pH', data: [6,6.2,6.1,6.3,6.8], borderWidth: 2, borderColor:'#0277bd' },
          { label: 'Turbidity', data: [5,4.8,4.6,5.1,5.4], borderWidth: 2, borderColor:'#00838f' },
          { label: 'TDS', data: [3,2.8,2.7,3.1,3.3], borderWidth: 2, borderColor:'#004d40' }
        ]
      },
      options: { responsive: true }
    })
    // Map Initialization
var map = L.map('map').setView([30.0444, 31.2357], 12); // Cairo (مثال)

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
}).addTo(map);

// مثال: نقطة على الخريطة
L.marker([30.0444, 31.2357]).addTo(map)
  .bindPopup("Water Issue Location")
  .openPopup();
