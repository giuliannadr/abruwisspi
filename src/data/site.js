// Configuración del sitio en un solo lugar.
// Mail y LinkedIn: los del CV de Abril (2026-12-03). Instagram: pendiente. Behance no va (pedido de Giuli).
// Los links vacíos ('') no se muestran en la página.
export const site = {
  nombre: 'Abril',
  apellido: 'Wisspi',
  nombreCompleto: 'Abril Wissinger Spinassi', // el de su CV y LinkedIn
  ciudad: 'Buenos Aires',
  herramientas: 'Illustrator, Photoshop, Figma y Canva', // las de su CV
  rol: 'Diseño de comunicación visual',
  disciplinas: ['Diseño de comunicación visual', 'Diseño UX/UI'], // abajo en la portada
  frase: 'Diseño afiches, packaging, discos y piezas para redes. También saco las fotos.',
  mail: 'abrilwisspi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abrilwissinger',
  instagram: '',
  cv: '/Abril_Wissinger_Spinassi_CV.pdf', // el CV de Abril (Descargas, 2026-12-03)
}

export const img = (name, size = '') => `/img/${name}${size ? `-${size}` : ''}.webp`
