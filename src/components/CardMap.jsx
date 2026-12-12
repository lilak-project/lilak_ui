/**
 * CardMap — cards in fixed columns, joined by dotted lines; no library, no automatic layout.
 * The card is lilak_flow's FlowMap card (a coloured bar on the left, a title row, a value row),
 * coloured with DOCK tokens. Click a card: its lines go dark, the rest fade; click it again or
 * the board, and all show.
 *
 *   <CardMap columns={[{ key: 'host', title: 'Hosts', color: 'var(--dock-info-text)' }, …]}
 *     cards={[{ id, col: 'host', title, value, tone: 'ok' | 'warn' | 'bad', color, hint }]}
 *     links={[{ from, to, dashed, tone }]} picked={id} onPick={(id | null) => …} />
 *
 * `tone`: warn = amber, bad = red — a card's bar, border and value; a link's line (a broken or waiting one).
 * The bar wears its column's colour, or the card's own `color`.
 * `picked`/`onPick` make it controlled; without them it keeps its own pick.
 */
import { useLayoutEffect, useRef, useState } from 'react'
import './CardMap.css'

const curve = (a, z) => {
  const mx = (a.x + z.x) / 2
  return `M${a.x},${a.y} C${mx},${a.y} ${mx},${z.y} ${z.x},${z.y}`
}

// One empty array for every render: a fresh `[]` default would re-run the layout effect forever.
const NONE = []

export default function CardMap({ columns = NONE, cards = NONE, links = NONE, picked, onPick, empty = null }) {
  const [own, setOwn] = useState(null)
  const focus = onPick ? picked ?? null : own
  const pick = (id) => (onPick ? onPick(id) : setOwn(id))
  const box = useRef(null)
  const at = useRef({})
  const [paths, setPaths] = useState([])

  // Where each card sits, measured after layout and again when the board changes size.
  useLayoutEffect(() => {
    if (!box.current) return undefined
    const place = () => {
      const b = box.current.getBoundingClientRect()
      const rect = (id) => { const r = at.current[id]?.getBoundingClientRect(); return r && { l: r.left - b.left, r: r.right - b.left, y: r.top - b.top + r.height / 2 } }
      setPaths(links.map((l, i) => {
        const a = rect(l.from), z = rect(l.to)
        if (!a || !z) return null
        const fwd = a.l <= z.l
        return { ...l, i, d: curve({ x: fwd ? a.r : a.l, y: a.y }, { x: fwd ? z.l : z.r, y: z.y }) }
      }).filter(Boolean))
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [cards, links])

  if (!cards.length) return empty
  const hit = (l) => !!focus && (l.from === focus || l.to === focus)
  const colour = Object.fromEntries(columns.map((c) => [c.key, c.color]))
  const lit = new Set(focus ? [focus, ...links.filter(hit).flatMap((l) => [l.from, l.to])] : [])
  return (
    <div className={`cm-box${focus ? ' focused' : ''}`} ref={box} style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
      onClick={() => pick(null)}>
      <svg className="cm-lines" aria-hidden="true">
        {/* the lit lines last, so they lie on top */}
        {[...paths.filter((l) => !hit(l)), ...paths.filter(hit)].map((l) => (
          <path key={l.i} d={l.d} className={`${hit(l) ? 'on' : ''}${l.dashed ? ' dashed' : ''}${l.tone && l.tone !== 'ok' ? ` ${l.tone}` : ''}`} />
        ))}
      </svg>
      {columns.map((c) => (
        <div key={c.key} className="cm-col">
          <div className="cm-head">{c.color && <i style={{ background: c.color }} />}{c.title}</div>
          {cards.filter((x) => x.col === c.key).map((x) => (
            <div key={x.id} ref={(el) => { at.current[x.id] = el }} role="button" tabIndex={0}
              className={`cm-card${x.tone && x.tone !== 'ok' ? ` ${x.tone}` : ''}${lit.has(x.id) ? ' on' : ''}${focus === x.id ? ' picked' : ''}`}
              style={x.color || colour[x.col] ? { '--cm-col': x.color || colour[x.col] } : undefined} title={x.hint || x.title}
              onClick={(e) => { e.stopPropagation(); pick(focus === x.id ? null : x.id) }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(focus === x.id ? null : x.id) } }}>
              <div className="cm-row cm-title">{x.title}</div>
              <div className="cm-row cm-value">{x.value || ' '}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
