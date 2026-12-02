import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }

function Base({ size = 20, children, ...r }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...r}>
      {children}
    </svg>
  )
}

export const Camara = (p: P) => (
  <Base {...p}><path d="M14.5 4h-5L7.5 6.5H4.5A2 2 0 0 0 2.5 8.5v9a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-3z" /><circle cx="12" cy="13" r="3.5" /></Base>
)
export const Galeria = (p: P) => (
  <Base {...p}><rect x="3" y="3" width="18" height="18" rx="2.5" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.5-3.5a2 2 0 0 0-2.8 0L5 21" /></Base>
)
export const Escanear = (p: P) => (
  <Base {...p}><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" /><circle cx="12" cy="12" r="4" /></Base>
)
/** Guía de encuadre: esquinas de visor con un fruto centrado */
export const Encuadre = (p: P) => (
  <Base strokeWidth={1.2} {...p}>
    <path d="M3 7.5V5a2 2 0 0 1 2-2h2.5M16.5 3H19a2 2 0 0 1 2 2v2.5M21 16.5V19a2 2 0 0 1-2 2h-2.5M7.5 21H5a2 2 0 0 1-2-2v-2.5" />
    <circle cx="12" cy="12.4" r="4.2" />
    <path d="M10.6 8.5 12 9.6l1.4-1.1" />
  </Base>
)
export const Lista = (p: P) => (
  <Base {...p}><path d="M9 6h11M9 12h11M9 18h11" /><circle cx="4.5" cy="6" r="1" /><circle cx="4.5" cy="12" r="1" /><circle cx="4.5" cy="18" r="1" /></Base>
)
export const Info = (p: P) => (
  <Base {...p}><circle cx="12" cy="12" r="9.5" /><path d="M12 16.5v-5M12 8h.01" /></Base>
)
export const Matriz = (p: P) => (
  <Base {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="2" /><path d="M12 3.5v17M3.5 12h17" /><path d="m6.5 7.5 1.5 1.5 2.5-3" /></Base>
)
export const Check =(p: P) => (<Base {...p}><path d="M20 6 9 17l-5-5" /></Base>)
export const Cruz = (p: P) => (<Base {...p}><path d="M18 6 6 18M6 6l12 12" /></Base>)
export const Alerta = (p: P) => (
  <Base {...p}><path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /><path d="M12 9.5v4M12 17h.01" /></Base>
)
export const Basura = (p: P) => (
  <Base {...p}><path d="M3 6h18M8 6V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V6M18.5 6l-.8 13a2 2 0 0 1-2 1.9H8.3a2 2 0 0 1-2-1.9L5.5 6" /></Base>
)
export const Descargar = (p: P) => (
  <Base {...p}><path d="M12 3v12M7 10l5 5 5-5M4 19.5h16" /></Base>
)
export const Copiar = (p: P) => (
  <Base {...p}><rect x="8.5" y="8.5" width="12" height="12" rx="2" /><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" /></Base>
)
export const Imprimir = (p: P) => (
  <Base {...p}><path d="M7 8V3.5h10V8M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="7" y="13.5" width="10" height="7" rx="1" /></Base>
)
export const Flecha = (p: P) => (<Base {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Base>)
export const Mas = (p: P) => (<Base {...p}><path d="M12 5v14M5 12h14" /></Base>)
export const Sol = (p: P) => (
  <Base {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></Base>
)
export const Candado = (p: P) => (
  <Base {...p}><rect x="4" y="10.5" width="16" height="10.5" rx="2" /><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" /></Base>
)
export const Capas = (p: P) => (
  <Base {...p}><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></Base>
)
export const Objetivo = (p: P) => (
  <Base {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></Base>
)

/** Puntos de una estrella de cinco puntas: la corona (cáliz) del arándano */
function corona(cx: number, cy: number, r: number, ri = r * 0.45) {
  return Array.from({ length: 10 }, (_, k) => {
    const a = ((k * 36 - 90) * Math.PI) / 180
    const rr = k % 2 ? ri : r
    return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`
  }).join(' ')
}

/** Arándano con su corona y el brillo de la pruina */
function Fruto({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} style={{ fill: 'var(--il-fruto)' }} />
      <path d={`M${cx - r * 0.72} ${cy + r * 0.1}a${r * 0.75} ${r * 0.75} 0 0 0 ${r * 0.5} ${r * 0.58}`} fill="none" strokeWidth={r * 0.14} strokeLinecap="round" style={{ stroke: 'var(--il-pruina)' }} opacity={0.75} />
      <polygon points={corona(cx, cy - r * 0.62, r * 0.32)} strokeWidth={r * 0.06} strokeLinejoin="round" style={{ fill: 'var(--il-corona)', stroke: 'var(--il-corona)' }} />
    </g>
  )
}

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="marca-logo" aria-hidden="true">
      <rect width="64" height="64" rx="15" style={{ fill: 'var(--logo-fondo)' }} />
      <circle cx="31" cy="37" r="18" style={{ fill: 'var(--logo-fruto)' }} />
      <path d="M19 41a13 13 0 0 0 8 9" fill="none" strokeWidth="3" strokeLinecap="round" style={{ stroke: 'var(--logo-fondo)' }} opacity={0.35} />
      <polygon points={corona(31, 25, 7, 3.1)} strokeWidth="1.6" strokeLinejoin="round" style={{ fill: 'var(--logo-fondo)', stroke: 'var(--logo-fondo)' }} />
      <path d="M38 20c2-7 8-11 16-11-1 8-7 12-16 11z" style={{ fill: 'var(--logo-hoja)' }} />
    </svg>
  )
}

/** Estado vacío de la captura: el fruto centrado sobre la cartulina gris, dentro del visor */
export function IlustracionCaptura({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 168 128" className={className} aria-hidden="true">
      <rect x="18" y="14" width="132" height="100" rx="6" style={{ fill: 'var(--il-cartulina)' }} />
      <path d="M8 26V12a4 4 0 0 1 4-4h14M142 8h14a4 4 0 0 1 4 4v14M160 102v14a4 4 0 0 1-4 4h-14M26 120H12a4 4 0 0 1-4-4v-14"
        fill="none" strokeWidth="3" strokeLinecap="round" style={{ stroke: 'var(--marca)' }} />
      <ellipse cx="84" cy="88" rx="17" ry="4" style={{ fill: 'var(--il-linea)' }} opacity={0.25} />
      <Fruto cx={84} cy={64} r={22} />
      <path d="M62 100h44M62 96v8M106 96v8" fill="none" strokeWidth="1.5" strokeLinecap="round" style={{ stroke: 'var(--il-linea)' }} />
    </svg>
  )
}

/** Estado vacío del lote: un clamshell con un solo fruto y el resto de espacios por llenar */
export function IlustracionLote({ className }: { className?: string }) {
  const huecos: [number, number][] = [[60, 52], [92, 52], [124, 52], [44, 82], [76, 82], [108, 82], [140, 82]]
  return (
    <svg viewBox="0 0 184 124" className={className} aria-hidden="true">
      <rect x="14" y="24" width="156" height="88" rx="14" fill="none" strokeWidth="2.5" style={{ stroke: 'var(--il-linea)' }} />
      <path d="M34 24v-6a6 6 0 0 1 6-6h104a6 6 0 0 1 6 6v6" fill="none" strokeWidth="2.5" style={{ stroke: 'var(--il-linea)' }} />
      <path d="M70 17h8M88 17h8M106 17h8" strokeWidth="2.5" strokeLinecap="round" style={{ stroke: 'var(--il-linea)' }} />
      {huecos.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="12" fill="none" strokeWidth="1.8" strokeDasharray="3 4" style={{ stroke: 'var(--il-linea)' }} />
      ))}
      <Fruto cx={30} cy={52} r={13} />
      <path d="M36 37c3-6 9-9 15-8-2 6-8 9-15 8z" style={{ fill: 'var(--il-hoja)' }} />
    </svg>
  )
}
