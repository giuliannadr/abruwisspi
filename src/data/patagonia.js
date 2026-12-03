// Patagonia, manual de identidad visual de Abril (PDF de 31 páginas, Downloads/PATAGONIA_TP4_TP5_...).
// Los textos son los del PDF, tal cual; las partes van en el mismo orden que el manual (pedido de Giuli, 2026-12-03):
// proceso → construcción → marca → normativa cromática → aplicaciones → papelería.

export const investigacion = {
  titulo: 'La Patagonia',
  bajada: 'Investigación conceptual',
  foto: { src: 'tallado.webp', w: 396, h: 554, alt: 'Escultura tallada en un tronco quemado, en la Patagonia' },
  texto: [
    'La región asignada para desarrollar el trabajo fue la Patagonia Argentina, una zona reconocida por sus paisajes, su diversidad natural y su riqueza cultural. Dentro de este contexto, uno de los temas abordados fue la cultura de los pueblos originarios y su relación con los recursos naturales de la región. Estos pueblos fueron fundamentales en la construcción de la identidad cultural de la Patagonia, ya que desarrollaron formas de vida, costumbres y conocimientos relacionados con el ambiente en el que habitaban.',
    'En este caso, se destacó la importancia de la madera, un recurso natural que estuvo presente desde hace mucho tiempo en la vida de las comunidades originarias. La utilizaban para fabricar herramientas, recipientes, utensilios y distintos objetos necesarios para la vida cotidiana. También aprovechaban las características de cada árbol según el uso que necesitaban darle, demostrando un gran conocimiento de la naturaleza y de los materiales que tenían a su alcance.',
    'La madera no era solamente un recurso útil, sino que también formaba parte de sus costumbres, sus conocimientos y sus formas de expresión cultural. Esta relación entre las personas y la naturaleza es una característica importante para comprender la identidad de la Patagonia.',
    'A partir de esto, se buscó recuperar el valor de la madera como un elemento representativo de la región y llevarlo al diseño de su marca. La idea fue que la identidad visual no representara únicamente un paisaje, sino que también transmitiera parte de su historia, su cultura y sus recursos naturales. De esta manera, la madera funciona como una referencia visual que conecta el pasado de los pueblos originarios con la identidad actual de la Patagonia.',
  ],
}

export const arboles = {
  titulo: 'Árboles importantes',
  bajada: 'Exploración',
  foto: { src: 'bosque.webp', w: 735, h: 865, alt: 'Bosque de lengas visto desde abajo, con hojas amarillas' },
  texto: [
    'La Patagonia argentina cuenta con una gran variedad de árboles nativos que forman parte de sus bosques y de su identidad natural. Cada especie tiene características propias y ofrece distintos tipos de madera, que históricamente se aprovecharon para la construcción, la fabricación de herramientas, los muebles y las artesanías.',
    'Entre los árboles más representativos se encuentra el alerce patagónico, conocido también como lahuán, cuya madera es liviana, resistente y muy duradera. El pehuén o araucaria se destaca por sus semillas, los piñones, que son un alimento ancestral para el pueblo mapuche, aunque su madera también tuvo diversos usos. El ciprés de la cordillera posee una madera aromática y resistente, utilizada tradicionalmente en construcciones y carpintería.',
    'La lenga es una madera semidura, de tonos rosados y marrones, fácil de trabajar y muy utilizada en muebles, pisos y revestimientos. El coihue, en cambio, tiene una madera más pesada y compacta, adecuada para distintos trabajos de construcción. El roble pellín se caracteriza por su gran dureza y resistencia, mientras que el arrayán posee una madera densa y dura, empleada tradicionalmente en herramientas y trabajos artesanales.',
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
    'El Bosque Tallado, ubicado en el cerro Piltriquitrón, cerca de El Bolsón, Río Negro, es un museo de esculturas al aire libre que nació después de los incendios forestales que afectaron un bosque de lengas en 1982. En 1998, artistas impulsaron la idea de transformar los troncos quemados en obras de arte, dándoles una nueva vida.',
    'El lugar cuenta con alrededor de 60 esculturas realizadas principalmente sobre troncos de lenga secos o afectados por el fuego. Los artistas utilizaron herramientas como motosierras, gubias y formones para crear figuras humanas, seres fantásticos y formas abstractas.',
    'Su importancia está en la unión entre arte, naturaleza y cultura, ya que representa la posibilidad de transformar la destrucción en algo valioso y destaca la madera como un material que permite expresar la identidad de la Patagonia.',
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
