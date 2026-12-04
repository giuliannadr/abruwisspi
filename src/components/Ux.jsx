// Diseño UX/UI: Vinnovis contado como caso (2026-12-03). Mismo estudio limpio que Patagonia (clases .estudio),
// en el orden del proceso: el problema, la investigación, la estructura, la interfaz y la voz.
// Las láminas salen del deck de Abril y las pantallas del archivo de UI; todo se puede ver en grande.
import { Ampliable } from './Ampliar'
import { figmas, intro, ficha, citas, investigacion, estructura, pantallas, voz } from '../data/vinnovis'

const V = (n) => `/img/vinnovis/${n}`
const chica = (n) => V(n.replace('.webp', '-sm.webp'))

const Parte = ({ nombre, children }) => (
  <section className="estudio__parte" aria-label={nombre}>
    <h3 className="estudio__rotulo" data-reveal>{nombre}</h3>
    {children}
  </section>
)

const Lamina = ({ l, i = 0 }) => (
  <figure className="ux__lamina" data-reveal style={{ '--i': i }}>
    <Ampliable src={V(l.src)} w={l.w} h={l.h} alt={l.alt}>
      <img src={chica(l.src)} srcSet={`${chica(l.src)} 900w, ${V(l.src)} ${l.w}w`} sizes="(max-width: 860px) 100vw, 1000px" width={l.w} height={l.h} alt={l.alt} loading="lazy" decoding="async" />
    </Ampliable>
  </figure>
)

export default function Ux() {
  return (
    <div className="estudio ux">
      <header className="estudio__cabeza" data-reveal>
        <p className="estudio__disc">App mobile · Caso completo</p>
        <h2 className="estudio__titulo">Vinnovis</h2>
      </header>

      <Parte nombre="El problema">
        <div className="ux__intro">
          <div className="estudio__texto" data-reveal>
            <p className="estudio__copete">{intro[0]}</p>
            <p>{intro[1]}</p>
          </div>
          <dl className="ux__ficha" data-reveal style={{ '--i': 1 }}>
            {ficha.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
            <div>
              <dt>En Figma</dt>
              <dd>
                <ul className="ux__figmas">
                  {figmas.map((f) => (
                    <li key={f.href}><a href={f.href} target="_blank" rel="noreferrer">{f.nombre}</a></li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </Parte>

      <Parte nombre="Investigación">
        <p className="ux__bajada" data-reveal>{investigacion.texto}</p>
        <ul className="ux__citas">
          {citas.map((c, i) => (
            <li key={c} data-reveal style={{ '--i': i }}><q>{c}</q></li>
          ))}
        </ul>
        <div className="ux__laminas">
          {investigacion.laminas.map((l, i) => <Lamina key={l.src} l={l} i={i} />)}
        </div>
      </Parte>

      <Parte nombre="Arquitectura y flujos">
        <p className="ux__bajada" data-reveal>{estructura.texto}</p>
        <div className="ux__laminas">
          {estructura.laminas.map((l, i) => <Lamina key={l.src} l={l} i={i} />)}
        </div>
      </Parte>

      <Parte nombre="Interfaz">
        <ul className="ux__pantallas">
          {pantallas.map((p, i) => (
            <li key={p.src} data-reveal style={{ '--i': i % 4 }}>
              <Ampliable src={V(p.src)} w={431} h={930} alt={`Pantalla de Vinnovis: ${p.nombre}`}>
                <img src={V(p.src)} width="431" height="930" alt={`Pantalla de Vinnovis: ${p.nombre}`} loading="lazy" decoding="async" />
              </Ampliable>
              <span>{p.nombre}</span>
            </li>
          ))}
        </ul>
      </Parte>

      <Parte nombre="Voz y tono">
        <p className="ux__bajada" data-reveal>{voz.texto}</p>
        <div className="ux__laminas">
          <Lamina l={voz.lamina} />
        </div>
      </Parte>
    </div>
  )
}
