// Vinnovis: el proyecto final de Diseño UX/UI Avanzado de Abril (deck de 54 láminas y archivo de UI en Figma).
// Los textos salen tal cual del deck (2026-12-03); las láminas y las pantallas se capturaron del Figma.
// Las imágenes están en /public/img/vinnovis.

// los cuatro archivos de Figma de Abril (links que pasó Giuli, 2026-12-03)
export const figmas = [
  { nombre: 'Presentación final, UX/UI Avanzado', href: 'https://www.figma.com/deck/pAuhBJG9naI13DT9c0SCfk' },
  { nombre: 'UX Research', href: 'https://www.figma.com/deck/5yE16sqtjvVXWsaqMKg2be' },
  { nombre: 'UX Writing', href: 'https://www.figma.com/deck/PTTHhvjuZOSDYspUBKVmsG' },
  { nombre: 'Pantallas de la app (UI)', href: 'https://www.figma.com/design/EUj7oK7dKQ5J4u7srVWG4q' },
]

export const intro = [
  'Vinnovis es una app pensada para acercar el mundo del vino a todas las personas, desde expertos hasta quienes recién comienzan a explorar. No es solo una herramienta para elegir vinos, sino una guía confiable y educativa que te recomienda etiquetas según tu gusto, tu comida o el momento que querés vivir.',
  'El objetivo es que tanto expertos como principiantes puedan descubrir, aprender y disfrutar del vino sin sentirse limitados por la falta de conocimiento o por herramientas complejas.',
]

export const ficha = [
  ['Proyecto', 'Final de Diseño UX/UI Avanzado (Coderhouse)'],
  ['Hice', 'Investigación, arquitectura, flujos, UX writing e interfaz'],
  ['Herramientas', 'Figma, UXtweak'],
]

// lo que dijeron en las entrevistas (lámina 9)
export const citas = [
  'A veces me frustra no saber si el vino que elijo vale lo que cuesta.',
  'Quiero algo simple, con reseñas claras de gente común, no solo de expertos.',
  'Me serviría para descubrir vinos que se ajusten a mi gusto sin complicaciones.',
]

const L = (src, alt) => ({ src, w: 1456, h: 820, alt }) // láminas enteras del deck (16:9)

export const investigacion = {
  texto: 'Se hicieron tres entrevistas a personas de 25 a 45 años para entender cómo eligen y compran vino, qué apps usan y qué las frustra. De ahí salió Mariana, la persona usuaria, y el mapa de su recorrido con la app.',
  laminas: [
    L('persona.webp', 'User persona: Mariana, 28 años, recepcionista; metas, motivaciones y frustraciones'),
    L('trayectoria.webp', 'Mapa de trayectoria de Mariana: decidir, registrarse, buscar, valorar y compartir, con sus oportunidades'),
  ],
}

export const estructura = {
  texto: 'Con lo aprendido se rearmó la arquitectura de la información y se validó con un tree testing: diez personas de 19 a 30 años resolvieron cada tarea en cinco minutos como máximo.',
  laminas: [
    L('arquitectura.webp', 'Arquitectura de la información nueva: onboarding, home personalizada, exploración, comunidad, mi cava, compra y configuración'),
    L('tree-testing.webp', 'Tree testing con dos tareas: 10 usuarios testeados, menos de 5 minutos para completarlas'),
    L('wireflow.webp', 'Task flow y wireflow de una compra: filtrar, elegir el vino, cargar el envío y pagar'),
  ],
}

// pantallas finales, en el orden del recorrido (431 × 930 cada una)
export const pantallas = [
  { src: 'ingresar.webp', nombre: 'Ingreso' },
  { src: 'registro.webp', nombre: 'Registro' },
  { src: 'inicio.webp', nombre: 'Recomendaciones' },
  { src: 'vino.webp', nombre: 'Ficha del vino' },
  { src: 'escaner.webp', nombre: 'Escáner de etiquetas' },
  { src: 'perfil.webp', nombre: 'Perfil' },
  { src: 'mis-vinos.webp', nombre: 'Mis vinos' },
]

export const voz = {
  texto: 'La voz de la app se apoya en cuatro ideas: innovación, confianza, simplicidad y cercanía. Hablar de vino de manera accesible y cálida, con instrucciones directas y sin tecnicismos innecesarios.',
  lamina: L('voz.webp', 'Matriz de voz: innovación, confianza, simplicidad y cercanía, por concepto, verbosidad, vocabulario, gramática, puntuación y mayúsculas'),
}
