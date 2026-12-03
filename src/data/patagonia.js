// Patagonia, manual de identidad visual de Abril (PDF de 31 páginas, Downloads/PATAGONIA_TP4_TP5_...).
// Los textos salen del PDF, resumidos a pedido de Giuli (2026-12-03); las partes van en el mismo orden que el manual (pedido de Giuli, 2026-12-03):
// proceso → construcción → marca → normativa cromática → aplicaciones → papelería.

export const investigacion = {
  titulo: 'La Patagonia',
  bajada: 'Investigación conceptual',
  foto: { src: 'tallado.webp', w: 396, h: 554, alt: 'Escultura tallada en un tronco quemado, en la Patagonia' },
  texto: [
    'La región asignada fue la Patagonia argentina. Se tomó la cultura de sus pueblos originarios y su relación con los recursos naturales, en especial la madera: con ella fabricaban herramientas, recipientes y objetos de la vida cotidiana, y formaba parte de sus costumbres y su expresión cultural.',
    'La marca recupera ese valor: la madera funciona como una referencia visual que conecta el pasado de los pueblos originarios con la identidad actual de la Patagonia.',
  ],
}

export const arboles = {
  titulo: 'Árboles importantes',
  bajada: 'Exploración',
  foto: { src: 'bosque.webp', w: 735, h: 865, alt: 'Bosque de lengas visto desde abajo, con hojas amarillas' },
  texto: [
    'La Patagonia tiene una gran variedad de árboles nativos, y cada uno ofrece una madera distinta: el alerce es liviano y duradero, el ciprés aromático, la lenga fácil de trabajar, el coihue pesado y el roble pellín muy resistente. Del pehuén, además, salen los piñones, un alimento ancestral del pueblo mapuche.',
  ],
  // en el orden de la página 6 del PDF, de izquierda a derecha (w/h de cada recorte)
  especies: [
    { nombre: 'Alerce patagónico', src: 'arbol-alerce.webp', w: 347, h: 900 },
    { nombre: 'Lenga', src: 'arbol-lenga.webp', w: 657, h: 900 },
    { nombre: 'Roble pellín', src: 'arbol-roble.webp', w: 777, h: 900 },
    { nombre: 'Coihue', src: 'arbol-coihue.webp', w: 958, h: 900 },
    { nombre: 'Pehuén', src: 'arbol-pehuen.webp', w: 562, h: 900 },
    { nombre: 'Ciprés', src: 'arbol-cipres.webp', w: 604, h: 900 },
  ],
}

export const lugar = {
  titulo: 'El Bosque Tallado',
  bajada: 'Lugar destacado',
  foto: { src: 'bosque-tallado.webp', w: 366, h: 451, alt: 'Rostro tallado en un tronco caído del Bosque Tallado' },
  texto: [
    'Museo de esculturas al aire libre en el cerro Piltriquitrón, cerca de El Bolsón. Nació después del incendio de 1982: en 1998, artistas impulsaron la idea de transformar los troncos quemados de lenga en obras, y hoy son unas 60 esculturas.',
    'Muestra cómo la madera puede convertir la destrucción en algo valioso y expresar la identidad de la Patagonia.',
  ],
}

export const referencias = {
  titulo: 'Pueblos originarios',
  bajada: 'Referencia',
  fotos: [
    { src: 'chemamull.webp', w: 900, h: 1200, alt: 'Chemamüll a la orilla del lago Nahuel Huapi', texto: 'La imagen muestra Chemamüll (estatuas de madera de origen mapuche) a la orilla del lago Nahuel Huapi en San Carlos de Bariloche, Argentina.' },
    { src: 'artesanos.webp', w: 900, h: 1200, alt: 'Piezas de madera en la Feria de Artesanos de Bariloche', texto: 'Feria de Artesanos de Bariloche: ubicada en San Carlos de Bariloche (Río Negro).' },
    { src: 'escultura.webp', w: 1199, h: 1197, alt: 'Escultura de madera con rostros, inspirada en el arte mapuche', texto: 'Esta obra es una escultura contemporánea inspirada en el arte mapuche.' },
  ],
}

// reducción hasta 2 cm (página 15): el ancho relativo de cada tamaño
export const reduccion = [
  { medida: '8 × 6', ancho: 100 },
  { medida: '6 × 4', ancho: 66 },
  { medida: '4 × 3', ancho: 46 },
  { medida: '2 × 2', ancho: 24 },
]

export const paleta = [
  { hex: '#EDE5D9', nombre: 'Crema' },
  { hex: '#BD9D7B', nombre: 'Madera' },
  { hex: '#211305', nombre: 'Corteza' },
]
