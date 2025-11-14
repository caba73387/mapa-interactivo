// assets/js/data.js
const lugares = [
  // 🏫 AULAS
  { id: 1, nombre: "Aula de Primer Curso", categoria: "aulas", coordenadas: [-19.155661470476527, -65.2244986257644], descripcion: "Aula donde estudian los estudiantes de primer curso", icono: "📚", foto: "aula_primer_curso.jpg" },
  { id: 2, nombre: "Aula de Segundo", categoria: "aulas", coordenadas: [-19.15570961070516, -65.22449326134631], descripcion: "Aula para estudiantes de segundo curso", icono: "📖", foto: "aula_segundo.jpg" },
  { id: 3, nombre: "Aula de Tercero (A)", categoria: "aulas", coordenadas: [-19.15575521722457, -65.22453081227295], descripcion: "Sección A de tercer curso", icono: "🎒", foto: "aula_tercero_a.jpg" },
  { id: 4, nombre: "Aula de Tercero (B)", categoria: "aulas", coordenadas: [-19.155745082443577, -65.22445571041969], descripcion: "Sección B de tercer curso", icono: "🎒", foto: "aula_tercero_b.jpg" },
  { id: 5, nombre: "Aula de Cuarto (A)", categoria: "aulas", coordenadas: [-19.155671605262672, -65.22450667239153], descripcion: "Sección A de cuarto curso", icono: "📝", foto: "aula_cuarto_a.jpg" },
  { id: 6, nombre: "Aula de Cuarto (B)", categoria: "aulas", coordenadas: [-19.1556969422253, -65.2244449815835], descripcion: "Sección B de cuarto curso", icono: "📝", foto: "aula_cuarto_b.jpg" },
  { id: 7, nombre: "Aula de Quinto (A)", categoria: "aulas", coordenadas: [-19.15577295308984, -65.22438329077546], descripcion: "Sección A de quinto curso", icono: "✏️", foto: "aula_quinto_a.jpg" },
  { id: 8, nombre: "Aula de Quinto (B)", categoria: "aulas", coordenadas: [-19.155760284614857, -65.22450399018248], descripcion: "Sección B de quinto curso", icono: "✏️", foto: "aula_quinto_b.jpg" },
  { id: 9, nombre: "Aula de Sexto (A)", categoria: "aulas", coordenadas: [-19.15563359981143, -65.22437256193928], descripcion: "Sección A de sexto curso - Nuestro curso", icono: "🎓", foto: "aula_sexto_a.jpg" },
  { id: 10, nombre: "Aula de Sexto (B)", categoria: "aulas", coordenadas: [-19.155712144401008, -65.22436719752119], descripcion: "Sección B de sexto curso", icono: "🎓", foto: "aula_sexto_b.jpg" },

  // 🔧 TALLERES
  { id: 11, nombre: "Aula de Sistemas Informáticos", categoria: "talleres", coordenadas: [-19.155607056301555, -65.22449514866975], descripcion: "Taller de computación y tecnología", icono: "💻", foto: "taller_sistemas.jpg" },
  { id: 12, nombre: "Taller de Mecánica de Motos", categoria: "talleres", coordenadas: [-19.155806, -65.223758], descripcion: "Taller especializado en motocicletas", icono: "🏍️", foto: "taller_mecanica_motos.jpg" },
  { id: 13, nombre: "Taller de Mecánica", categoria: "talleres", coordenadas: [-19.156106, -65.223658], descripcion: "Taller general de mecánica", icono: "🔧", foto: "taller_mecanica.jpg" },
  { id: 14, nombre: "Taller de Mecánica Industrial", categoria: "talleres", coordenadas: [-19.156206, -65.223558], descripcion: "Taller de mecánica para industria", icono: "⚙️", foto: "taller_mecanica_industrial.jpg" },
  { id: 15, nombre: "Taller de Mecánica Automotriz", categoria: "talleres", coordenadas: [-19.156306, -65.223458], descripcion: "Taller especializado en automóviles", icono: "🚗", foto: "taller_mecanica_automotriz.jpg" },
  { id: 16, nombre: "Taller de Electricidad Industrial", categoria: "talleres", coordenadas: [-19.156406, -65.223358], descripcion: "Taller de electricidad y electrónica", icono: "⚡", foto: "taller_electricidad_industrial.jpg" },
  { id: 17, nombre: "Taller de Carpintería", categoria: "talleres", coordenadas: [-19.156506, -65.223258], descripcion: "Taller de trabajo en madera", icono: "🪚", foto: "taller_carpinteria.jpg" },
  { id: 18, nombre: "Corte Confección", categoria: "talleres", coordenadas: [-19.155845680764436, -65.22423577077308], descripcion: "Taller de costura y diseño textil", icono: "🧵", foto: "taller_corte_confeccion.jpg" },
  { id: 19, nombre: "Gastronomía", categoria: "talleres", coordenadas: [-19.155754066056133, -65.2241184868546], descripcion: "Taller de cocina y gastronomía", icono: "👨‍🍳", foto: "taller_gastronomia.jpg" },

  // 🏛️ INFRAESTRUCTURA
  { id: 20, nombre: "Puerta principal de CEFIR VERA", categoria: "infraestructura", coordenadas: [-19.1537436764946, -65.22638094544328], descripcion: "Entrada principal del centro educativo", icono: "🏛️", foto: "puerta_principal.jpg" },
  { id: 21, nombre: "Dirección del CEA VERA", categoria: "infraestructura", coordenadas: [-19.155758327206485, -65.22421321617337], descripcion: "Oficina de dirección administrativa", icono: "👔", foto: "direccion_cea.jpg" },
  { id: 22, nombre: "Dirección del colegio Doroteo Hernández", categoria: "infraestructura", coordenadas: [-19.155641145531682, -65.22421096071339], descripcion: "Dirección de la unidad educativa", icono: "🏫", foto: "direccion_doroteo.jpg" },
  { id: 23, nombre: "Sala de maestros Doroteo Hernández", categoria: "infraestructura", coordenadas: [-19.155634753801568, -65.2241568296741], descripcion: "Sala de profesores y reuniones", icono: "👨‍🏫", foto: "sala_maestros.jpg" },
  { id: 24, nombre: "Internado Mamá Jeanete", categoria: "infraestructura", coordenadas: [-19.15552609434755, -65.22519659671451], descripcion: "Alojamiento para estudiantes internos", icono: "🏠", foto: "internado_mama_jeanete.jpg" },
  { id: 25, nombre: "Laboratorio de Física/Química", categoria: "infraestructura", coordenadas: [-19.155664581873303, -65.22454702424908], descripcion: "Laboratorio para prácticas científicas", icono: "🧪", foto: "laboratorio_fisica_quimica.jpg" },
  { id: 26, nombre: "Baños para estudiantes", categoria: "infraestructura", coordenadas: [-19.155917373635972, -65.22413384533426], descripcion: "Servicios sanitarios para estudiantes", icono: "🚻", foto: "banos_estudiantes.jpg" },
  { id: 27, nombre: "Baño Damas", categoria: "infraestructura", coordenadas: [-19.155970581173722, -65.22414189196141], descripcion: "Servicios sanitarios para mujeres", icono: "🚺", foto: "baño_damas.jpg" },

  // ⚽ DEPORTES
  { id: 28, nombre: "Campo deportivo CEFIR VERA", categoria: "deportes", coordenadas: [-19.15453868828311, -65.22554141701274], descripcion: "Cancha principal para actividades deportivas", icono: "⚽", foto: "campo_deportivo_cefir.jpg" },
  { id: 29, nombre: "Campo deportivo del Cortijo", categoria: "deportes", coordenadas: [-19.155268294192336, -65.22451770326812], descripcion: "Cancha deportiva de la comunidad", icono: "🏀", foto: "campo_deportivo_cortijo.jpg" },
  { id: 30, nombre: "Matute", categoria: "deportes", coordenadas: [-19.155144720416807, -65.22567249876846], descripcion: "Área recreativa y deportiva", icono: "🎯", foto: "matute.jpg" },

  // 🛍️ SERVICIOS
  { id: 31, nombre: "Panadería", categoria: "servicios", coordenadas: [-19.156806, -65.222958], descripcion: "Panadería y repostería del centro", icono: "🥖", foto: "panaderia.jpg" },
  { id: 32, nombre: "Planta procesadora de leche", categoria: "servicios", coordenadas: [-19.156906, -65.222858], descripcion: "Planta de procesamiento lácteo", icono: "🥛", foto: "planta_procesadora_leche.jpg" },
  { id: 33, nombre: "Quiosquito Doña Yoli", categoria: "servicios", coordenadas: [-19.155831228062265, -65.22431623554932], descripcion: "Puesto de venta de snacks y refrescos", icono: "🏪", foto: "quiosquito_doña_yoli.jpg" },
  { id: 34, nombre: "Oficina de PROYECTO LED", categoria: "servicios", coordenadas: [-19.154823438902735, -65.22542849465724], descripcion: "Oficina del proyecto de emprendimiento", icono: "💡", foto: "oficina_proyecto_led.jpg" },
  { id: 35, nombre: "Casita Roja", categoria: "servicios", coordenadas: [-19.155016, -65.224858], descripcion: "Espacio comunitario y de reuniones", icono: "🏡", foto: "casita_roja.jpg" },
  { id: 36, nombre: "Pozo del Padre", categoria: "servicios", coordenadas: [-19.15458336390703, -65.22496761886786], descripcion: "Pozo de agua histórico de la comunidad", icono: "💧", foto: "pozo_padre.jpg" },
  { id: 37, nombre: "Invernadero", categoria: "servicios", coordenadas: [-19.155027681538808, -65.22487847828226], descripcion: "Invernadero para prácticas agrícolas", icono: "🌱", foto: "invernadero.jpg" },
  { id: 38, nombre: "Carrera de veterinaria y zootecnia", categoria: "servicios", coordenadas: [-19.156606, -65.223258], descripcion: "Área de estudios veterinarios", icono: "🐄", foto: "carrera_veterinaria_zootecnia.jpg" }
];

const categoryColors = {
  aulas: '#3498db',
  talleres: '#e74c3c',
  deportes: '#06d6a0',
  infraestructura: '#ffd166',
  servicios: '#9b59b6'
};

const categoryNames = {
  aulas: '🏫 Aulas',
  talleres: '🔧 Talleres',
  deportes: '⚽ Deportes',
  infraestructura: '🏛️ Infraestructura',
  servicios: '🛍️ Servicios'
};