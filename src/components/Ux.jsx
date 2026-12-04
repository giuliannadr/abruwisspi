// Diseño UX/UI: Vinnovis como caso (v2, 2026-12-03, "celu fijo" elegido por Giuli).
// Un celular queda fijo a la derecha y cambia de pantalla según la etapa del proceso que se está leyendo;
// a la izquierda, cada etapa diseñada en la web (sin láminas en imagen). En celu, cada etapa trae su pantalla.
import { useEffect, useRef, useState } from 'react'
import { figmas, intro, ficha, pantallas, citas, persona, recorrido, arquitectura, test, flujo, voz } from '../data/vinnovis'

const V = (n) => `/img/vinnovis/${n}.webp`

const Pantalla = ({ id, className = '' }) => (
  <img className={className} src={V(id)} width="431" height="930" alt={`Pantalla de Vinnovis: ${pantallas[id]}`} loading="lazy" decoding="async" />
)

const Etapa = ({ i, pantalla, rotulo, titulo, children, etapas }) => (
  <section className="ux__etapa" data-etapa={i} ref={(el) => (etapas.current[i] = el)} aria-label={rotulo}>
    <p className="ux__rotulo" data-reveal>{rotulo}</p>
    <h3 className="ux__h" data-reveal>{titulo}</h3>
    <Pantalla id={pantalla} className="ux__en-celu" />
    {children}
  </section>
)

const orden = ['ingresar', 'inicio', 'vino', 'escaner', 'mis-vinos', 'perfil']

export default function Ux() {
  const [activa, setActiva] = useState(0)
  const etapas = useRef([])

  // la etapa que cruza el medio de la pantalla decide qué se ve en el celu
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActiva(Number(e.target.dataset.etapa))),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    etapas.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const p = { etapas }

  return (
    <div className="estudio ux">
      <header className="ux__cabeza">
        <div data-reveal>
          <p className="estudio__disc">App mobile · Caso completo</p>
          <h2 className="estudio__titulo">Vinnovis</h2>
          <p className="ux__intro">{intro}</p>
        </div>
        <dl className="ux__ficha" data-reveal style={{ '--i': 1 }}>
          {ficha.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
          <div>
            <dt>En Figma</dt>
            <dd className="ux__figmas">
              {figmas.map((f) => (
                <a key={f.href} href={f.href} target="_blank" rel="noreferrer">{f.nombre}</a>
              ))}
            </dd>
          </div>
        </dl>
      </header>

      <div className="ux__caso">
        <div className="ux__etapas">
          <Etapa i={0} pantalla={orden[0]} rotulo="El problema" titulo="Elegir vino sin saber de vino" {...p}>
            <ul className="ux__citas">
              {citas.map((c, k) => <li key={c} data-reveal style={{ '--i': k }}><q>{c}</q></li>)}
            </ul>
            <p className="ux__nota" data-reveal>Tres entrevistas a personas de 25 a 45 años sobre cómo eligen y compran vino.</p>
          </Etapa>

          <Etapa i={1} pantalla={orden[1]} rotulo="Persona usuaria" titulo="Mariana" {...p}>
            <div className="ux__persona" data-reveal>
              <p className="ux__persona-datos">{persona.datos}</p>
              <p className="ux__persona-bio">{persona.bio}</p>
            </div>
            <div className="ux__dos">
              <div data-reveal>
                <h4>Quiere</h4>
                <ul className="ux__lista">{persona.metas.map((m) => <li key={m}>{m}</li>)}</ul>
              </div>
              <div data-reveal style={{ '--i': 1 }}>
                <h4>Le frustra</h4>
                <ul className="ux__lista">{persona.frustraciones.map((m) => <li key={m}>{m}</li>)}</ul>
              </div>
            </div>
          </Etapa>

          <Etapa i={2} pantalla={orden[2]} rotulo="Mapa de trayectoria" titulo="Su recorrido con la app" {...p}>
            <ol className="ux__recorrido">
              {recorrido.map((r, k) => (
                <li key={r.etapa} data-reveal style={{ '--i': k }} data-animo={r.animo}>
                  <h4>{r.etapa}</h4>
                  <p><b>Funciona</b>{r.bien}</p>
                  <p><b>Duele</b>{r.dolor}</p>
                  <p className="ux__oportunidad"><b>Oportunidad</b>{r.oportunidad}</p>
                </li>
              ))}
            </ol>
          </Etapa>

          <Etapa i={3} pantalla={orden[3]} rotulo="Arquitectura y tree testing" titulo="Todo a mano en siete secciones" {...p}>
            <ul className="ux__arbol" data-reveal>
              {arquitectura.map(([rama, hojas]) => (
                <li key={rama}>
                  <h4>{rama}</h4>
                  <ul>{hojas.map((h) => <li key={h}>{h}</li>)}</ul>
                </li>
              ))}
            </ul>
            <div className="ux__test" data-reveal>
              <p><strong>{test.personas}</strong>{test.personasTxt}</p>
              <p><strong>{test.tiempo}</strong>{test.tiempoTxt}</p>
              <q>{test.tarea}</q>
            </div>
          </Etapa>

          <Etapa i={4} pantalla={orden[4]} rotulo="Task flow" titulo="Comprar en pocos pasos" {...p}>
            <ol className="ux__flujo">
              {flujo.map((f, k) => <li key={f} data-reveal style={{ '--i': k % 4 }}>{f}</li>)}
            </ol>
          </Etapa>

          <Etapa i={5} pantalla={orden[5]} rotulo="UX writing" titulo="Cómo habla Vinnovis" {...p}>
            <ul className="ux__voz">
              {voz.map((v, k) => (
                <li key={v.idea} data-reveal style={{ '--i': k }}>
                  <h4>{v.idea}</h4>
                  <p>{v.concepto}</p>
                  <p className="ux__como">{v.como}</p>
                </li>
              ))}
            </ul>
          </Etapa>
        </div>

        {/* el celu fijo: las pantallas apiladas, se ve la de la etapa activa */}
        <div className="ux__celu" aria-hidden="true">
          <div className="ux__marco">
            {orden.map((id, k) => (
              <Pantalla key={id} id={id} className={k === activa ? 'activa' : ''} />
            ))}
          </div>
          <p className="ux__celu-nombre">{pantallas[orden[activa]]}</p>
        </div>
      </div>
    </div>
  )
}
