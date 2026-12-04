// Configuración del sitio en un solo lugar.
// Mail y LinkedIn: los del CV de Abril (2026-12-03). Instagram, Behance y CV en PDF: pendientes.
// Los links vacíos ('') no se muestran en la página.
export const site = {
  nombre: 'Abril',
  apellido: 'Wisspi',
  rol: 'Diseño de comunicación visual',
  disciplinas: ['Diseño de comunicación visual', 'Diseño UX/UI'], // abajo en la portada
  frase: 'Diseño afiches, packaging, discos y piezas para redes. También saco las fotos.',
  mail: 'abrilwisspi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abrilwissinger',
  instagram: '',
  behance: '',
  cv: '',
}

export const img = (name, size = '') => `/img/${name}${size ? `-${size}` : ''}.webp`
