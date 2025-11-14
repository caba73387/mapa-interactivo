// service-worker.js
const CACHE_NAME = 'comunidad-cefir-vera-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/assets/css/style.css',
  '/assets/js/app.js',
  '/assets/js/data.js',
  '/assets/images/logo.png',
  '/assets/images/favicon.ico',
  '/assets/images/backgrounds/cefir_vera_aerea.jpg'
];

// Agregar automáticamente las 38 fotos de lugares
const lugaresFotos = [
  'aula_primer_curso.jpg', 'aula_segundo.jpg', 'aula_tercero_a.jpg', 'aula_tercero_b.jpg',
  'aula_cuarto_a.jpg', 'aula_cuarto_b.jpg', 'aula_quinto_a.jpg', 'aula_quinto_b.jpg',
  'aula_sexto_a.jpg', 'aula_sexto_b.jpg', 'taller_sistemas.jpg', 'taller_mecanica_motos.jpg',
  'taller_mecanica.jpg', 'taller_mecanica_industrial.jpg', 'taller_mecanica_automotriz.jpg',
  'taller_electricidad_industrial.jpg', 'taller_carpinteria.jpg', 'taller_corte_confeccion.jpg',
  'taller_gastronomia.jpg', 'puerta_principal.jpg', 'direccion_cea.jpg', 'direccion_doroteo.jpg',
  'sala_maestros.jpg', 'internado_mama_jeanete.jpg', 'laboratorio_fisica_quimica.jpg',
  'banos_estudiantes.jpg', 'baño_damas.jpg', 'campo_deportivo_cefir.jpg',
  'campo_deportivo_cortijo.jpg', 'matute.jpg', 'panaderia.jpg', 'planta_procesadora_leche.jpg',
  'quiosquito_doña_yoli.jpg', 'oficina_proyecto_led.jpg', 'casita_roja.jpg', 'pozo_padre.jpg',
  'invernadero.jpg', 'carrera_veterinaria_zootecnia.jpg'
];

lugaresFotos.forEach(foto => {
  urlsToCache.push(`/assets/images/lugares/${foto}`);
});

// Sonidos
const sounds = ['click.mp3', 'ding.mp3', 'level-up.mp3', 'whoosh.mp3'];
sounds.forEach(sound => {
  urlsToCache.push(`/assets/sounds/${sound}`);
});

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (!cacheWhitelist.includes(cacheName)) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
      .catch(() => {
        // Si es una imagen y no está en caché, devolver la aérea
        if (event.request.destination === 'image') {
          return caches.match('/assets/images/backgrounds/cefir_vera_aerea.jpg');
        }
      })
  );
});