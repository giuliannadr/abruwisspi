import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { reduce } from '../lib/motion'

// Contratapa: Abril sentada en el borde de la página, impresa en semitono como la portada.
// La tinta rosa se corre un poco con el mouse, como un riso fuera de registro.
// Los links salen de src/data/site.js; los que están vacíos no se muestran.
const anio = new Date().getFullYear()

export default function Cierre() {
  const fluo = useRef(null)
  const [copiado, setCopiado] = useState(false)
  const tCopiado = useRef(0)

  // En compu, mailto: no abre nada si no hay un programa de mail instalado (casi todos usan
  // Gmail en el navegador): ahí el click copia la dirección. En celu sigue abriendo la app de mail.
  const tocarMail = async (e) => {
    if (!matchMedia('(pointer: fine)').matches || !navigator.clipboard) return
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(site.mail)
    } catch {
      location.href = `mailto:${site.mail}`
      return
    }
    setCopiado(true)
    clearTimeout(tCopiado.current)
    tCopiado.current = setTimeout(() => setCopiado(false), 2200)
  }
  useEffect(() => () => clearTimeout(tCopiado.current), [])

  useEffect(() => {
    const el = fluo.current
    if (!el || reduce() || !matchMedia('(pointer: fine)').matches) return
    let tx = 10, ty = -6, x = tx, y = ty, raf = 0, visible = false
    const loop = () => {
      x += (tx - x) * 0.08
      y += (ty - y) * 0.08
      el.style.transform = `translate(${x}px, ${y}px)`
      // se duerme cuando llegó (o cuando no se ve) y despierta con el próximo movimiento
      raf = visible && Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(loop) : 0
    }
    const mover = (e) => {
      if (!visible) return
      const r = el.parentElement.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width - 0.5) * 18
      ty = ((e.clientY - r.top) / r.height - 0.5) * 12
      if (!raf) raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(el.parentElement)
    el.style.transform = `translate(${x}px, ${y}px)`
    addEventListener('pointermove', mover, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      removeEventListener('pointermove', mover)
    }
  }, [])

  const links = [
    { nombre: 'Mail', href: site.mail && `mailto:${site.mail}` },
    { nombre: 'LinkedIn', href: site.linkedin },
    { nombre: 'Instagram', href: site.instagram },
    { nombre: 'CV en PDF', href: site.cv },
  ].filter((l) => l.href) // un link sin dirección no se muestra

  return (
    <footer className="cierre" id="contacto">
      <div className="cierre__texto">
        <h2 className="cierre__invita" data-titulo><span>¿Hablamos?</span></h2>
        <p className="cierre__bajada" data-reveal style={{ '--i': 1 }}>
          Para proyectos o para charlar de diseño.
        </p>
        <ul className="cierre__links">
          {links.map((l, i) => {
            const esMail = l.nombre === 'Mail'
            const listo = esMail && copiado
            return (
              <li key={l.nombre} data-reveal style={{ '--i': i + 2 }}>
                <a
                  href={l.href}
                  target={l.href?.startsWith('http') || l.href?.endsWith('.pdf') ? '_blank' : undefined}
                  rel="noreferrer"
                  title={esMail ? site.mail : undefined}
                  onClick={esMail ? tocarMail : undefined}
                  className={listo ? 'es-copiado' : undefined}
                >
                  <span>{listo ? 'Mail copiado' : l.nombre}</span>
                  {listo ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
                  )}
                </a>
              </li>
            )
          })}
        </ul>
        <p className="sr-only" aria-live="polite">{copiado ? `Copiaste ${site.mail}` : ''}</p>
        <div className="cierre__legal">
          <span>{site.nombreCompleto}, {anio}</span>
          <span>Diseño de comunicación visual y UX/UI</span>
        </div>
      </div>
      <div className="cierre__abril" aria-hidden="true" data-entra="sube">
        <img className="cierre__abril-base" src="/tex/abril-cierre.png" width="785" height="1333" alt="" loading="lazy" decoding="async" />
        <div className="cierre__abril-fluo" ref={fluo} />
      </div>
    </footer>
  )
}
