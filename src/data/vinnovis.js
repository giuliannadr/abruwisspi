// Vinnovis: el proyecto final de Diseño UX/UI Avanzado de Abril (Coderhouse).
// v2 (2026-12-03, pedido de Giuli): el proceso se diseña en la web, sin láminas en imagen.
// Todos los datos salen tal cual del deck de Abril (54 láminas); las pantallas, del archivo de UI.

// los cuatro archivos de Figma de Abril (links que pasó Giuli, 2026-12-03)
export const figmas = [
  { nombre: 'Presentación final', href: 'https://www.figma.com/deck/pAuhBJG9naI13DT9c0SCfk' },
  { nombre: 'UX Research', href: 'https://www.figma.com/deck/5yE16sqtjvVXWsaqMKg2be' },
  { nombre: 'UX Writing', href: 'https://www.figma.com/deck/PTTHhvjuZOSDYspUBKVmsG' },
  { nombre: 'Pantallas (UI)', href: 'https://www.figma.com/design/EUj7oK7dKQ5J4u7srVWG4q' },
]

export const intro =
  'Vinnovis es una app pensada para acercar el mundo del vino a todas las personas, desde expertos hasta quienes recién comienzan a explorar. Una guía confiable que te recomienda etiquetas según tu gusto, tu comida o el momento que querés vivir.'

export const ficha = [
  ['Proyecto', 'Final de Diseño UX/UI Avanzado (Coderhouse)'],
  ['Hice', 'Investigación, arquitectura, flujos, UX writing e interfaz'],
  ['Herramientas', 'Figma, UXtweak'],
]

// pantallas finales (431 × 930), en /public/img/vinnovis
export const pantallas = {
  ingresar: 'Ingreso',
  registro: 'Registro',
  inicio: 'Recomendaciones',
  vino: 'Ficha del vino',
  escaner: 'Escáner de etiquetas',
  perfil: 'Perfil',
  'mis-vinos': 'Mis vinos',
}

// lo que dijeron en las entrevistas (lámina 9)
export const citas = [
  'A veces me frustra no saber si el vino que elijo vale lo que cuesta.',
  'Quiero algo simple, con reseñas claras de gente común, no solo de expertos.',
]

export const persona = {
  nombre: 'Mariana',
  datos: '28 años · Recepcionista',
  bio: 'Vive en la ciudad, trabaja desde casa y valora los momentos para relajarse con amigos o en pareja. Le gusta explorar nuevas experiencias gastronómicas, pero no tiene mucho conocimiento técnico sobre vinos.',
  metas: [
    'Encontrar vinos de buena calidad adaptados a sus gustos y presupuesto.',
    'Aprender lo básico de maridaje para sorprender en cenas con amigos.',
    'Tener una app que le dé recomendaciones confiables en pocos pasos.',
  ],
  frustraciones: [
    'Terminología técnica que no entiende.',
    'Información confusa en etiquetas de vinos.',
    'No saber si está eligiendo bien para cada ocasión.',
  ],
}

// mapa de trayectoria (lámina 18): cómo se sintió cada etapa, el dolor y la oportunidad
export const recorrido = [
  { etapa: 'Decidir usar la app', animo: 'bien', bien: 'La descarga es rápida y sencilla.', dolor: 'No hay información clara sobre las funciones principales antes de registrarse.', oportunidad: 'Landing clara que explique beneficios y un tutorial breve inicial.' },
  { etapa: 'Registro de la cuenta', animo: 'medio', bien: 'El registro es simple pero largo.', dolor: 'No se destacan los vinos recomendados de inicio.', oportunidad: 'Registro express y un perfil inicial con vinos sugeridos.' },
  { etapa: 'Buscar vino', animo: 'bien', bien: 'La ficha es clara y atractiva.', dolor: 'No hay filtros avanzados (uva, añada, precio).', oportunidad: 'Filtros por variedad, país y precio, y un comparador entre vinos.' },
  { etapa: 'Valorar y compartir', animo: 'bien', bien: 'Valorar con estrellas es rápido.', dolor: 'No hay opción de compartir directamente en Instagram stories.', oportunidad: 'Botón de compartir multiplataforma y ranking personal de vinos.' },
]

// arquitectura de la información nueva (lámina 32)
export const arquitectura = [
  ['Onboarding inteligente', ['Pantallas intro de beneficios', 'Registro rápido', 'Preferencias iniciales']],
  ['Home personalizada', ['Recomendaciones', 'Vinos populares', 'Acceso rápido a filtros']],
  ['Exploración avanzada', ['Filtros múltiples', 'Escaneo de etiqueta', 'Vista detalle ampliada']],
  ['Comunidad y reseñas', ['Feed de reseñas', 'Comentarios, fotos y valoraciones', 'Likes y respuestas']],
  ['Mi cava / Perfil', ['Historial de vinos probados', 'Favoritos', 'Lista de deseos']],
  ['Compra simplificada', ['Proceso en 2 o 3 pasos', 'Métodos de pago guardados', 'Seguimiento del pedido']],
  ['Configuración', ['Datos personales', 'Notificaciones', 'Idioma / moneda']],
]

// tree testing (lámina 27)
export const test = {
  personas: '10',
  personasTxt: 'personas testeadas, de 19 a 30 años',
  tiempo: '5 min',
  tiempoTxt: 'como máximo para resolver cada tarea',
  tarea: 'Imaginá que querés hacer un regalo y buscás un vino especial en la app: un Malbec de una bodega argentina, de $10.000 a $15.000. ¿Dónde irías para buscarlo?',
}

// task flow de una compra (lámina 37)
export const flujo = [
  'Entra a la app',
  'Explorar vinos',
  'Filtra: Malbec, Mendoza, precio',
  'Elige un vino',
  'Lee la ficha',
  'Añadir al carrito',
  'Datos de envío y pago',
  'Confirmación en la app y por mail',
]

// matriz de voz (lámina 42): cada idea con su concepto y cómo se escribe
export const voz = [
  { idea: 'Innovación', concepto: 'Inspirar a descubrir vinos y experiencias únicas.', como: 'Lenguaje sensorial: aromas, sabores, maridajes.' },
  { idea: 'Confianza', concepto: 'Transmitir credibilidad y recomendaciones seguras.', como: 'Preciso, sin exageraciones. Mensajes afirmativos.' },
  { idea: 'Simplicidad', concepto: 'Hacer fácil la búsqueda, selección y compra.', como: 'Palabras simples, frases cortas, sin tecnicismos.' },
  { idea: 'Cercanía', concepto: 'Hablar de vino de manera accesible y cálida.', como: 'Tono cotidiano y un “nosotros” inclusivo.' },
]
