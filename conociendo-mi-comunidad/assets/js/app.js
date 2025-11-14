// assets/js/app.js
let map;
let markers = [];
let currentFilter = 'all';
let discovered = new Set(JSON.parse(localStorage.getItem('discovered') || '[]'));
let badges = JSON.parse(localStorage.getItem('badges') || '[false,false,false]');

const sounds = {
  click: new Audio('assets/sounds/click.mp3'),
  ding: new Audio('assets/sounds/ding.mp3'),
  levelUp: new Audio('assets/sounds/level-up.mp3')
};

function playSound(name) {
  const s = sounds[name];
  if (s) {
    s.currentTime = 0;
    s.play().catch(() => {});
  }
}

const cefiritoKB = lugares.reduce((acc, l) => {
  acc[l.nombre.toLowerCase()] = l;
  return acc;
}, {});

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('app-loaded');
  setupListeners();
  initMap();
  renderList();
  updateBadges();
});

function setupListeners() {
  const searchInput = document.getElementById('searchInput');
  const suggestions = document.getElementById('suggestions');

  searchInput.addEventListener('input', e => {
    const term = e.target.value.toLowerCase();
    if (term.length > 0) {
      const matches = lugares.filter(l => 
        l.nombre.toLowerCase().includes(term) || 
        l.descripcion.toLowerCase().includes(term)
      );
      showSuggestions(matches);
    } else {
      suggestions.style.display = 'none';
    }
  });

  searchInput.addEventListener('focus', () => {
    if (searchInput.value.length > 0) {
      const term = searchInput.value.toLowerCase();
      const matches = lugares.filter(l => 
        l.nombre.toLowerCase().includes(term) || 
        l.descripcion.toLowerCase().includes(term)
      );
      showSuggestions(matches);
    }
  });

  searchInput.addEventListener('blur', () => {
    setTimeout(() => {
      suggestions.style.display = 'none';
    }, 200);
  });

  document.addEventListener('click', e => {
    if (!suggestions.contains(e.target)) {
      suggestions.style.display = 'none';
    }
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const cat = e.target.dataset.category;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentFilter = cat;
      filterPlaces(document.getElementById('searchInput').value, cat);
    });
  });

  document.getElementById('locateBtn').addEventListener('click', () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(pos => {
      const coords = [pos.coords.latitude, pos.coords.longitude];
      map.setView(coords, 17);
      L.marker(coords).addTo(map).bindPopup('<b>¡Estás aquí!</b>').openPopup();
    });
  });

  document.getElementById('satelliteBtn').addEventListener('click', () => {
    toggleSatelliteView();
  });

  document.getElementById('iaInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') {
      const query = e.target.value.toLowerCase();
      const lugar = Object.values(cefiritoKB).find(l => 
        l.nombre.toLowerCase().includes(query) || 
        l.descripcion.toLowerCase().includes(query)
      );
      if (lugar) {
        map.setView(lugar.coordenadas, 18);
        const marker = markers.find(m => m.lugar.id === lugar.id);
        marker?.marker.openPopup();
        document.querySelector('.ia-message').textContent = `¡Listo! ${lugar.nombre} está aquí.`;
      } else {
        document.querySelector('.ia-message').textContent = "Lo siento, no encontré ese lugar.";
      }
      e.target.value = '';
    }
  });
}

function showSuggestions(matches) {
  const suggestions = document.getElementById('suggestions');
  suggestions.innerHTML = '';
  if (matches.length > 0) {
    matches.forEach(lugar => {
      const item = document.createElement('div');
      item.className = 'suggestion-item';
      item.textContent = lugar.nombre;
      item.addEventListener('click', () => {
        document.getElementById('searchInput').value = lugar.nombre;
        suggestions.style.display = 'none';
        filterPlaces(lugar.nombre, currentFilter);
      });
      suggestions.appendChild(item);
    });
    suggestions.style.display = 'block';
  } else {
    suggestions.style.display = 'none';
  }
}

function initMap() {
  map = L.map('map').setView([-19.155706, -65.224158], 17);

  // Capa base: OpenStreetMap
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 19
  }).addTo(map);

  addMarkers();
}

function addMarkers() {
  lugares.forEach(lugar => {
    const foto = `assets/images/lugares/${lugar.foto}`;
    const popup = `
      <div class="place-popup">
        <img src="${foto}" alt="${lugar.nombre}" onerror="this.src='assets/images/backgrounds/cefir_vera_aerea.jpg'">
        <h3>${lugar.icono} ${lugar.nombre}</h3>
        <span style="background:${categoryColors[lugar.categoria]};color:white;padding:4px 10px;border-radius:12px;font-size:0.85em;">
          ${categoryNames[lugar.categoria]}
        </span>
        <p style="margin-top:8px;line-height:1.4;">${lugar.descripcion}</p>
      </div>
    `;
    const marker = L.marker(lugar.coordenadas).bindPopup(popup);
    marker.on('click', () => {
      playSound('click');
      discover(lugar.id);
    });
    marker.addTo(map);
    markers.push({ marker, lugar });
  });
}

function discover(id) {
  if (!discovered.has(id)) {
    discovered.add(id);
    localStorage.setItem('discovered', JSON.stringify(Array.from(discovered)));
    playSound('ding');
    checkBadges();
  }
}

function checkBadges() {
  const n = discovered.size;
  let changed = false;
  if (n >= 1 && !badges[0]) { badges[0] = true; changed = true; }
  if (n >= 5 && !badges[1]) { badges[1] = true; changed = true; playSound('levelUp'); }
  if (n >= 10 && !badges[2]) { badges[2] = true; changed = true; playSound('levelUp'); }
  if (changed) {
    localStorage.setItem('badges', JSON.stringify(badges));
    updateBadges();
  }
}

function updateBadges() {
  document.querySelectorAll('.badge').forEach((el, i) => {
    if (badges[i]) el.classList.add('unlocked');
  });
}

function renderList(filtered = lugares) {
  const container = document.getElementById('placesList');
  if (!container) return;
  container.innerHTML = '';

  filtered.forEach(lugar => {
    const item = document.createElement('div');
    item.className = 'place-item';
    item.style.borderLeftColor = categoryColors[lugar.categoria];
    item.innerHTML = `
      <div class="place-icon">${lugar.icono}</div>
      <div class="place-info">
        <h3>${lugar.nombre}</h3>
        <span class="place-category" style="background:${categoryColors[lugar.categoria]}20;color:${categoryColors[lugar.categoria]};">
          ${categoryNames[lugar.categoria]}
        </span>
        <p class="place-desc">${lugar.descripcion}</p>
      </div>
    `;
    item.addEventListener('click', () => {
      playSound('click');
      const m = markers.find(m => m.lugar.id === lugar.id);
      if (m) {
        map.setView(lugar.coordenadas, 18);
        m.marker.openPopup();
        discover(lugar.id);
      }
    });
    container.appendChild(item);
  });
}

function filterPlaces(term = '', cat = 'all') {
  let f = lugares;
  if (term) {
    f = f.filter(l => l.nombre.toLowerCase().includes(term) || l.descripcion.toLowerCase().includes(term));
  }
  if (cat !== 'all') f = f.filter(l => l.categoria === cat);
  renderList(f);
  updateMarkers(f);
}

function updateMarkers(filtered) {
  markers.forEach(m => map.removeLayer(m.marker));
  markers.forEach(m => {
    if (filtered.some(l => l.id === m.lugar.id)) m.marker.addTo(map);
  });
}

function toggleSatelliteView() {
  alert("Función de vista satelital: usa tu foto aérea como fondo (implementación en desarrollo)");
}