// Marca y papelería: Patagonia, el manual de identidad visual de Abril (PDF de 31 páginas, 116 MB).
// v4-v6 (2026-12-03): las partes siguen el orden del manual: proceso (investigación, exploración, bocetos),
// construcción, marca, normativa cromática, aplicaciones y papelería. Los textos salen de data/patagonia.js.
// Sigue siendo un estudio limpio sobre el papel claro del sitio; el marrón de la marca queda en las piezas.
// La marca y los bocetos son PNG transparentes usados como máscara CSS (.signo) para pintarlos.
import { useState } from 'react'
import { Ampliable } from './Ampliar'
import { investigacion, arboles, lugar, referencias, reduccion, paleta } from '../data/patagonia'

const P = (n) => `/img/patagonia/${n}`

// una pieza de papelería con frente y dorso: se da vuelta al tocarla, como las cartas (mismo giro 3D)
const Girable = ({ nombre, frente, dorso, w, h }) => {
  const [vuelta, setVuelta] = useState(false)
  return (
    <button
      type="button"
      className="girable"
      data-flip={vuelta}
      style={{ '--ar': w / h }}
      aria-pressed={vuelta}
      aria-label={`${nombre}, ${vuelta ? 'dorso' : 'frente'}. Tocá para darlo vuelta.`}
      onClick={() => setVuelta((v) => !v)}
    >
      <span className="girable__cuerpo">
        <span className="girable__cara">
          <img src={P(frente)} width={w} height={h} alt="" loading="lazy" decoding="async" />
        </span>
        <span className="girable__cara girable__cara--dorso">
          <img src={P(dorso)} width={w} height={h} alt="" loading="lazy" decoding="async" />
        </span>
      </span>
    </button>
  )
}
const CORTEZA = '#211305'

const Signo = ({ src, ar, className = '', label, color = CORTEZA }) => (
  <span
    className={`signo ${className}`}
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    style={{ '--src': `url(${P(src)})`, '--ar': ar, background: color }}
  />
)

const Parte = ({ nombre, children, className = '' }) => (
  <section className={`estudio__parte ${className}`} aria-label={nombre}>
    <h3 className="estudio__rotulo" data-reveal>{nombre}</h3>
    {children}
  </section>
)

// una foto que se puede ver en grande
const Foto = ({ f, className = '' }) => (
  <Ampliable src={P(f.src)} w={f.w} h={f.h} alt={f.alt} className={className}>
    <img src={P(f.src)} width={f.w} height={f.h} alt={f.alt} loading="lazy" decoding="async" />
  </Ampliable>
)

// un tema del proceso (v5, 2026-12-03, "bloque compacto" elegido por Giuli): el título grande arriba;
// debajo, foto y texto pegados en un bloque angosto y centrado. El primer párrafo es el copete.
const Tema = ({ t, invertido = false, children }) => (
  <article className={`estudio__tema ${invertido ? 'estudio__tema--inv' : ''}`}>
    <header className="estudio__tema-cabeza" data-reveal>
      <p className="estudio__bajada">{t.bajada}</p>
      <h4 className="estudio__subtitulo">{t.titulo}</h4>
    </header>
    <div className="estudio__tema-cuerpo">
      <figure className="estudio__tema-foto" data-reveal style={{ '--fw': `${t.foto.w}px` }}>
        <Foto f={t.foto} />
      </figure>
      <div className="estudio__texto" data-reveal style={{ '--i': 1 }}>
        {t.texto.map((p, i) => (
          <p key={p.slice(0, 24)} className={i === 0 ? 'estudio__copete' : undefined}>{p}</p>
        ))}
      </div>
    </div>
    {children}
  </article>
)

export default function Marca() {
  return (
    <div className="estudio">
      <header className="estudio__cabeza" data-reveal>
        <p className="estudio__disc">Manual de identidad visual</p>
        <h2 className="estudio__titulo">Patagonia</h2>
      </header>

      <Parte nombre="Proceso">
        <Tema t={investigacion} />
        <Tema t={arboles} invertido>
          <ul className="estudio__arboles" aria-label="Árboles nativos de la Patagonia">
            {arboles.especies.map((a, i) => (
              <li key={a.src} data-reveal style={{ '--i': i, '--ar': a.w / a.h }}>
                <img src={P(a.src)} width={a.w} height={a.h} alt="" loading="lazy" decoding="async" />
                <span>{a.nombre}</span>
              </li>
            ))}
          </ul>
        </Tema>
        <Tema t={lugar} />

        <article className="estudio__tema estudio__tema--ref">
          <header className="estudio__tema-cabeza" data-reveal>
            <p className="estudio__bajada">{referencias.bajada}</p>
            <h4 className="estudio__subtitulo">{referencias.titulo}</h4>
          </header>
          <ul className="estudio__refs">
            {referencias.fotos.map((f, i) => (
              <li key={f.src} data-reveal style={{ '--i': i }}>
                <Foto f={f} className="estudio__ref" />
                <p>{f.texto}</p>
              </li>
            ))}
          </ul>
        </article>

        <article className="estudio__tema estudio__tema--bocetos">
          <figure data-reveal>
            <Ampliable src={P('boceto-mano-tinta.png')} w={1254} h={986} alt="Bocetos a mano de la letra P" className="estudio__marco estudio__marco--mano">
              {/* la tinta sola, sin el papel ni el renglón de la foto */}
              <Signo src="boceto-mano-tinta.png" ar={1254 / 986} className="estudio__mano" label="Bocetos a mano de la letra P con vetas de madera" />
            </Ampliable>
            <figcaption>Bocetos</figcaption>
          </figure>
          <figure data-reveal style={{ '--i': 1 }}>
            <div className="estudio__digitales">
              {[
                ['boceto-1.png', 425, 562],
                ['boceto-2.png', 452, 554],
                ['boceto-3.png', 462, 562],
              ].map(([src, w, h], i) => (
                <Ampliable key={src} src={P(src)} w={w} h={h} alt={`Boceto digital ${i + 1} de la P`} className="estudio__marco">
                  <Signo src={src} ar={w / h} className="estudio__digital" label={`Boceto digital ${i + 1} de la P`} />
                </Ampliable>
              ))}
            </div>
            <figcaption>Bocetos digitales</figcaption>
          </figure>
        </article>
      </Parte>

      <Parte nombre="Construcción" className="estudio__construccion">
        <figure data-reveal>
          <Ampliable src={P('grilla.png')} w={1040} h={1430} alt="Grilla de construcción del isotipo" className="estudio__grilla">
            <img src={P('grilla.png')} width="1040" height="1430" alt="Grilla de construcción del isotipo con circunferencias" loading="lazy" decoding="async" />
          </Ampliable>
          <figcaption>Grilla</figcaption>
        </figure>
      </Parte>

      <Parte nombre="Marca" className="estudio__marca">
        <figure className="estudio__principal" data-reveal>
          <Ampliable src={P('marca-vertical.png')} w={984} h={1481} alt="Marca Patagonia, sistema principal">
            <Signo src="marca-vertical.png" ar={984 / 1481} className="estudio__vertical" label="Marca Patagonia, sistema principal" />
          </Ampliable>
          <figcaption>Sistema principal</figcaption>
        </figure>

        <figure className="estudio__reduccion" data-reveal>
          <ul>
            {reduccion.map((r) => (
              <li key={r.medida} style={{ '--w': r.ancho / 100 }}>
                <Signo src="marca-vertical.png" ar={984 / 1481} />
                <span>{r.medida} cm</span>
              </li>
            ))}
          </ul>
          <figcaption>Reducción hasta 2 cm</figcaption>
        </figure>

        <figure className="estudio__variables" data-reveal>
          <ul>
            <li>
              <Signo src="marca-vertical.png" ar={984 / 1481} className="estudio__var--v" label="Versión vertical" />
            </li>
            <li>
              <Signo src="logotipo.png" ar={1242 / 566} className="estudio__var--h" label="Versión horizontal" />
            </li>
            <li>
              <Signo src="marca-apilada.png" ar={908 / 660} className="estudio__var--a" label="Versión con el nombre apilado" />
            </li>
          </ul>
          <figcaption>Variables de ubicación</figcaption>
        </figure>
      </Parte>

      <Parte nombre="Normativa cromática">
        <div className="estudio__byn">
          <figure data-reveal>
            <div className="estudio__fondo" style={{ background: '#FFFFFF' }}>
              <Signo src="marca-vertical.png" ar={984 / 1481} color="#1D1D1D" label="Marca en positivo" />
            </div>
            <figcaption>Positivo · #1D1D1D</figcaption>
          </figure>
          <figure data-reveal style={{ '--i': 1 }}>
            <div className="estudio__fondo" style={{ background: '#1D1D1D' }}>
              <Signo src="marca-vertical.png" ar={984 / 1481} color="#FFFFFF" label="Marca en negativo" />
            </div>
            <figcaption>Negativo · #FFFFFF</figcaption>
          </figure>
        </div>
        <ul className="estudio__paleta">
          {paleta.map((c, i) => (
            <li key={c.hex} data-reveal style={{ '--i': i }}>
              <span className="estudio__circulo" style={{ background: c.hex }} />
              <b>{c.nombre}</b>
              <span>{c.hex}</span>
            </li>
          ))}
        </ul>
      </Parte>

      <Parte nombre="Aplicaciones">
        <div className="estudio__aplic">
          <figure data-reveal>
            <Foto f={{ src: 'maqueta-1.webp', w: 702, h: 918, alt: 'Isotipo tallado en madera, de frente' }} className="estudio__foto" />
          </figure>
          <figure data-reveal style={{ '--i': 1 }}>
            <Foto f={{ src: 'maqueta-2.webp', w: 672, h: 840, alt: 'Isotipo tallado en madera, colgado en la pared con luz de ventana' }} className="estudio__foto" />
          </figure>
        </div>
        <p className="estudio__pie" data-reveal>Maqueta de la marca en volumen</p>
      </Parte>

      {/* papelería (v6): cada pieza separada y derecha, en el orden del manual. La hoja, el sobre y la
          tarjeta se dan vuelta al tocarlos para ver el dorso (pedido de Giuli, como las cartas). */}
      <Parte nombre="Papelería">
        <div className="estudio__papeleria">
          <figure className="estudio__hoja" data-reveal>
            <Girable nombre="Hoja de documento" frente="hoja.webp" dorso="hoja-b.webp" w={1400} h={1980} />
            <figcaption>Hoja de documento <span>· tocala para ver el dorso</span></figcaption>
          </figure>
          <div className="estudio__giran">
            <figure data-reveal style={{ '--i': 1 }}>
              <Girable nombre="Sobre" frente="sobre-frente.webp" dorso="sobre-dorso.webp" w={1400} h={700} />
              <figcaption>Sobre <span>· tocalo para ver el dorso</span></figcaption>
            </figure>
            <figure className="estudio__tarjeta" data-reveal style={{ '--i': 2 }}>
              <Girable nombre="Tarjeta personal" frente="tarjeta-frente.webp" dorso="tarjeta-dorso.webp" w={1339} h={867} />
              <figcaption>Tarjeta personal <span>· tocala para ver el dorso</span></figcaption>
            </figure>
          </div>
        </div>
      </Parte>
    </div>
  )
}
