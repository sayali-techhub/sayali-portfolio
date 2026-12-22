import { useRef } from 'react'
import { projects } from '../data'
import { useScene, range, eInOut, eOut } from '../engine/hooks'
import { Roll } from '../components/Chrome'

/* A perspective floor that rushes forward while scrolling through projects. */
export function WorkBack() {
  const root = useRef<HTMLDivElement>(null)
  const floor = useRef<HTMLDivElement>(null)
  useScene('work', ({ p, vis }) => {
    root.current!.style.opacity = String(vis)
    root.current!.style.visibility = vis <= 0 ? 'hidden' : 'visible'
    floor.current!.style.backgroundPosition = `0 ${p * 2400}px, 0 0`
  })
  return (
    <div className="work-back" ref={root}>
      <div className="floor-wrap"><div className="floor" ref={floor} /></div>
    </div>
  )
}

function Visual({ kind }: { kind: 'gauge' | 'heatmap' | 'outfit' }) {
  if (kind === 'gauge')
    return (
      <div className="vis vis-gauge">
        <div className="g-score" style={{ marginTop: 0 }}>
          <b>JAVA</b>
          <span className="mono">SPRING BOOT · POSTGRESQL</span>
        </div>
        <div className="g-rows">
          {[
            { label: 'User account creation & balance inquiries', tag: 'REST API' },
            { label: 'Debit & credit payment transfers', tag: 'TRANSFER' },
            { label: 'Idempotency handling during retries', tag: 'SAFE' },
            { label: 'PostgreSQL transactions & DB locking', tag: 'LOCK' },
          ].map((r, i) => (
            <div key={r.label} className={'g-row' + (i % 2 === 0 ? ' hot' : '')}>
              <span className="dot" />
              {r.label}
              <span className="mono">{r.tag}</span>
            </div>
          ))}
        </div>
      </div>
    )

  return (
    <div className="vis vis-gauge">
      <div className="g-score" style={{ marginTop: 0 }}>
        <b>PYTHON</b>
        <span className="mono">DATA ANALYSIS · MACHINE LEARNING</span>
      </div>
      <div className="g-rows">
        {[
          { label: 'Student survey data collection & cleaning', tag: 'SURVEY' },
          { label: 'ChatGPT · GitHub Copilot · Gemini · Claude', tag: 'AI TOOLS' },
          { label: 'Classification & clustering models', tag: 'ML' },
          { label: 'Visual charts & productivity patterns', tag: 'CHARTS' },
        ].map((r, i) => (
          <div key={r.label} className={'g-row' + (i % 2 === 0 ? ' hot' : '')}>
            <span className="dot" />
            {r.label}
            <span className="mono">{r.tag}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Work() {
  const cards = useRef<HTMLDivElement[]>([])
  const head = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const N = projects.length

  useScene('work', ({ enter, p, exit }) => {
    // deck with a little dwell on each card
    const raw = range(p, 0.06, 0.94) * (N - 1)
    const base = Math.floor(raw)
    const q = Math.min(N - 1, base + eInOut(raw - base))
    cards.current.forEach((c, i) => {
      const d = q - i
      let z, y, rx, op, sc
      if (d <= 0) {
        z = d * 300
        y = d * 3.2
        rx = d * -4
        sc = 1
        op = Math.max(0, 1 + d * 1.15)
      } else {
        z = d * 900
        y = -d * 12
        rx = d * 28
        sc = 1
        op = Math.max(0, 1 - d * 1.8)
      }
      const intro = eOut(range(enter, 0.4, 1))
      const ex = exit
      c.style.transform = `translate3d(${-ex * 40}vw,${y + (1 - intro) * 60}vh,${z}px) rotateX(${rx}deg) rotateY(${(1 - intro) * -25 + ex * -20}deg) scale(${sc})`
      c.style.opacity = String(op * Math.min(1, intro * 1.4))
      c.style.zIndex = String(100 - Math.round(Math.abs(d) * 10) + (d > 0 ? -50 : 0))
      c.style.pointerEvents = Math.abs(d) < 0.4 ? 'auto' : 'none'
    })
    const idx = Math.round(q)
    count.current!.textContent = String(idx + 1).padStart(2, '0')
    bar.current!.style.transform = `scaleX(${q / (N - 1)})`
    head.current!.style.opacity = String(Math.min(1, enter * 1.6) * Math.max(0, 1 - exit * 2.4))
  })

  return (
    <section id="work" className="scene" style={{ height: '380vh' }}>
      <div className="sticky">
        <div className="work-head" ref={head}>
          <div className="label mono"><span className="red">(02)</span> — Projects</div>
          <div className="work-count">
            <span ref={count}>01</span><span className="of">/ 0{N}</span>
          </div>
          <div className="work-bar"><div ref={bar} /></div>
        </div>

        <div className="deck">
          {projects.map((pr, i) => (
            <div className="card" key={pr.no} ref={(e) => { if (e) cards.current[i] = e }}>
              <div className="card-info">
                <div className="card-top mono">
                  <span className="red">{pr.no}</span>
                  <span>{pr.kind}</span>
                </div>
                <h3>{pr.name}</h3>
                <p>{pr.desc}</p>
                <div className="chips">
                  {pr.tech.map((t) => <span key={t}>{t}</span>)}
                </div>
                <a className="card-link" href={pr.link} target="_blank" rel="noreferrer" data-cursor="Code">
                  <Roll>View on GitHub</Roll> <span>↗</span>
                </a>
              </div>
              <Visual kind={pr.visual} />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
