/**
 * Select — a dropdown drawn in the page, written exactly like `<select>`:
 *
 *   <Select className="rl-in" value={v} onChange={(e) => set(e.target.value)}>
 *     <option value="a">A</option>
 *   </Select>
 *
 * Not the browser's own: in a portal service, once its native menu had closed
 * the next click on the page was lost (reproduced only by removing the menu —
 * the browser's reason is unknown).
 *
 * The list stays where it is in the DOM, so a modal's "clicked outside" check
 * still counts it as inside, and takes its look from the page around it. It is
 * `position: fixed` so an `overflow: hidden` pane or a table row can't clip it.
 *
 * Six or more to choose from (SEARCH_FROM): the open list has a search box at its top, what is typed
 * narrows it, ↑ ↓ Enter Esc work from the box. `search` asks for the box however few there are (a list
 * that will grow, picked by name); `search={false}` leaves it out however many.
 * `steady`: as wide as its widest option, so that a bar does not move when the choice changes.
 * An <option>'s `title` is its tooltip.
 *
 * Combo (below) is the other kind: a text box that offers what is known while anything may be typed —
 * what an <input list> with a <datalist> is. Both open the same list.
 */
import { Children, Fragment, isValidElement, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import './Select.css'

// The colour the portal knows this page's service by, for one that sets no --rk-brand (Select.css).
const COLOR = globalThis.__PORTAL_SERVICE__?.color
const MAIN = COLOR ? { '--lk-main': COLOR } : undefined

function readOptions(children) {
  const rows = []
  Children.forEach(children, (c) => {
    if (!isValidElement(c)) return
    if (c.type === Fragment) rows.push(...readOptions(c.props.children))
    else if (c.type === 'optgroup') rows.push({ header: c.props.label }, ...readOptions(c.props.children))
    else if (c.type === 'option') {
      const label = Children.toArray(c.props.children).join('')
      if (!c.props.hidden) rows.push({ value: String(c.props.value ?? label), label, disabled: c.props.disabled, title: c.props.title })
    }
  })
  return rows
}

// The nearest background anyone actually painted.
function paintedBehind(el) {
  for (; el; el = el.parentElement) {
    const bg = getComputedStyle(el).backgroundColor
    if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') return bg
  }
  return '#fff'
}

/** From how many options the list opens with a search box. */
export const SEARCH_FROM = 6
const FIND_WIDTH = 270

/** The open list, under `anchor` (or over it, where there is more room): fixed, so no pane clips it, in the
 *  type and on the background of the page around the anchor. It shuts on a press outside, a scroll of
 *  what is under it, a resize. `n`: how many rows it holds — it is put in place again when they change.
 *  `role`, `className`: for a button that opens a list of its own rows (racklist links.jsx). */
export function List({ id, anchor, menu, box, shut, n, min, max, tall = Infinity, role = 'listbox', className = '', children }) {
  // Before paint. The list is measured at 0,0, so where it actually lands is the
  // offset of any transformed ancestor that fixed positioning is relative to.
  useLayoutEffect(() => {
    const m = menu.current, r = anchor.current.getBoundingClientRect(), around = anchor.current.parentElement
    const cs = getComputedStyle(anchor.current)
    Object.assign(m.style, { left: '0px', top: '0px', maxHeight: '', fontFamily: cs.fontFamily, fontSize: cs.fontSize,
      background: paintedBehind(around), color: getComputedStyle(around).color,
      minWidth: `${Math.min(Math.max(r.width, min || 0), window.innerWidth - 8)}px`, maxWidth: max ? `${Math.max(r.width, max)}px` : '' })
    const zero = m.getBoundingClientRect(), below = window.innerHeight - r.bottom
    const up = Math.min(m.offsetHeight, tall) > below && r.top > below
    m.style.maxHeight = `${Math.min(tall, Math.max(120, (up ? r.top : below) - 8))}px`
    m.style.left = `${Math.max(4, Math.min(r.left, window.innerWidth - m.offsetWidth - 4)) - zero.left}px`
    m.style.top = `${(up ? r.top - m.offsetHeight : r.bottom) - zero.top}px`
  }, [n])   // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const away = (e) => { if (!anchor.current?.contains(e.target) && !menu.current?.contains(e.target)) shut() }
    const scrolled = (e) => { if (e.target !== anchor.current && !menu.current?.contains(e.target)) shut() }
    document.addEventListener('pointerdown', away, true)
    window.addEventListener('scroll', scrolled, true)
    window.addEventListener('resize', shut)
    window.addEventListener('blur', shut)
    return () => {
      document.removeEventListener('pointerdown', away, true)
      window.removeEventListener('scroll', scrolled, true)
      window.removeEventListener('resize', shut)
      window.removeEventListener('blur', shut)
    }
  }, [])   // eslint-disable-line react-hooks/exhaustive-deps
  // A row or a draggable under the field should not hear about the list, a <label> around it should not
  // re-open it, and a press in it leaves the caret where it was.
  const keep = (e) => { if (!box?.current || e.target !== box.current) e.preventDefault(); e.stopPropagation() }
  return (
    <span ref={menu} id={id} role={role} className={`lk-list ${className}`.trim()}
      onPointerDown={(e) => e.stopPropagation()} onMouseDown={keep} onClick={keep}>{children}</span>
  )
}

/** One row of it. `at`: the one the keys or the pointer are on; `on`: the one chosen. */
const Row = ({ id, at, on, off, title, hint, onAt, onPick, children }) => (
  <span id={id} role="option" aria-selected={!!on} aria-disabled={off || undefined} title={title}
    className={off ? 'lk-select-off' : at ? 'at' : undefined}
    onPointerEnter={off ? undefined : onAt}
    // A mouse picks on press; a finger on the click, so scrolling the
    // list by touch doesn't pick whatever it starts on.
    onPointerDown={(e) => { if (!off && e.pointerType !== 'touch' && e.button === 0) { e.preventDefault(); onPick() } }}
    onClick={() => { if (!off) onPick() }}>{children}{hint ? <small>{hint}</small> : null}</span>
)

export default function Select({ value, onChange, children, required, name, className = '', style, search, steady, ...rest }) {
  const [open, setOpen] = useState(false)
  const [at, setAt] = useState(-1)
  const btn = useRef(null)
  const menu = useRef(null)
  const typed = useRef({ s: '', t: 0 })
  const box = useRef(null)
  const listId = useId()
  const [q, setQ] = useState('')

  const rows = readOptions(children)
  const searchable = search ?? rows.filter((r) => !r.header).length >= SEARCH_FROM
  // What is in sight: every row, or — something typed — the options that have it.
  const need = q.trim().toLowerCase()
  const vis = rows.map((_, i) => i).filter((i) => !need || (!rows[i].header && rows[i].label.toLowerCase().includes(need)))
  const can = (i) => !!rows[i] && !rows[i].header && !rows[i].disabled && vis.includes(i)
  const cur = String(value ?? '')
  const found = rows.findIndex((r) => !r.header && r.value === cur)
  // A value with no option shows the first one, as a <select> does.
  const shown = found >= 0 ? found : rows.findIndex((_, i) => can(i))

  const toggle = () => {
    if (open) return setOpen(false)
    btn.current.focus({ preventScroll: true })
    setQ('')
    setAt(shown)
    setOpen(true)
  }
  const choose = (i) => {
    setOpen(false)
    if (searchable) btn.current?.focus({ preventScroll: true })
    if (rows[i].value === cur) return
    const target = { value: rows[i].value, name }
    onChange?.({ target, currentTarget: target })
  }
  const row = (i) => (typeof document === 'undefined' ? null : document.getElementById(`${listId}-${i}`))
  const go = (i) => {
    setAt(i)
    row(i)?.scrollIntoView?.({ block: 'nearest' })
  }
  const step = (from, d) => {
    for (let i = from + d; i >= 0 && i < rows.length; i += d) if (can(i)) return go(i)
  }
  // The search box's keys: moving and picking go to the list, the rest is typing.
  const onBoxKey = (e) => {
    e.stopPropagation()
    e.nativeEvent.stopPropagation()
    if (e.key === 'ArrowDown') { e.preventDefault(); step(can(at) ? at : -1, 1) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); step(can(at) ? at : rows.length, -1) }
    else if (e.key === 'Enter') { e.preventDefault(); if (can(at)) choose(at) }
    else if (e.key === 'Escape') { e.preventDefault(); setOpen(false); btn.current?.focus({ preventScroll: true }) }
    else if (e.key === 'Tab') setOpen(false)
  }
  const typing = (v) => {
    setQ(v)
    const n = v.trim().toLowerCase()
    const first = rows.findIndex((r) => !r.header && !r.disabled && (!n || r.label.toLowerCase().includes(n)))
    setAt(first)
  }

  const onKey = (e) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); toggle() }
      return
    }
    // Native too: a window-level shortcut or a modal's Esc belongs to the list while it is open.
    e.stopPropagation()
    e.nativeEvent.stopPropagation()
    if (e.key === 'Tab') return setOpen(false)
    if (e.key.length > 1 && !['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', 'Escape'].includes(e.key)) return
    if (e.metaKey || e.ctrlKey) return
    e.preventDefault()
    if (e.key === 'ArrowDown') step(at, 1)
    else if (e.key === 'ArrowUp') step(at, -1)
    else if (e.key === 'Home') step(-1, 1)
    else if (e.key === 'End') step(rows.length, -1)
    else if (e.key === 'Enter' || e.key === ' ') { if (can(at)) choose(at) }
    else if (e.key === 'Escape') setOpen(false)
    else {
      const t = typed.current
      const now = Date.now()
      t.s = (now - t.t > 700 ? '' : t.s) + e.key.toLowerCase()
      t.t = now
      const hit = rows.findIndex((r, i) => can(i) && r.label.toLowerCase().startsWith(t.s))
      if (hit >= 0) go(hit)
    }
  }

  // After the list's own effect, which puts it in place.
  useEffect(() => {
    if (!open) return
    row(shown)?.scrollIntoView?.({ block: 'nearest' })
    if (searchable) box.current?.focus({ preventScroll: true })
  }, [open])   // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <button {...rest} ref={btn} type="button" role="combobox" className={`lk-select ${className}`.trim()}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? listId : undefined}
        aria-activedescendant={open && at >= 0 ? `${listId}-${at}` : undefined}
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 4, textAlign: 'left', whiteSpace: 'nowrap', ...style }}
        // On press rather than on click: Safari spends the first click in an
        // unfocused frame on the frame. The click still comes from the keyboard.
        onPointerDown={(e) => { if (e.button === 0) { e.preventDefault(); toggle() } }}
        onClick={(e) => { if (e.detail === 0) toggle() }}
        onKeyDown={onKey}>
        {steady ? (
          <span className="lk-select-steady">
            {rows.map((r, i) => (r.header != null ? null : <span key={i} aria-hidden={i !== shown}>{r.label}</span>))}
          </span>
        ) : <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{rows[shown]?.label}</span>}
        <span className="lk-select-caret" aria-hidden="true" style={MAIN} />
      </button>
      {required ? (
        <input tabIndex={-1} aria-hidden="true" required value={rows[shown]?.value ?? ''} onChange={() => {}}
          style={{ position: 'absolute', opacity: 0, width: 0, height: 0, padding: 0, border: 0, pointerEvents: 'none' }} />
      ) : null}
      {open ? (
        <List id={listId} anchor={btn} menu={menu} box={box} shut={() => setOpen(false)} n={vis.length} min={searchable ? FIND_WIDTH : 0}>
          {searchable && (
            <span className="lk-select-top">
              {/* Phosphor's list-magnifying-glass, its path alone: the dropdown does not pull icons.jsx in. */}
              <svg viewBox="0 0 256 256" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,72h72a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm88,48H40a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16Zm109.66,13.66a8,8,0,0,1-11.32,0L206,177.36A40,40,0,1,1,217.36,166l20.3,20.3A8,8,0,0,1,237.66,197.66ZM184,168a24,24,0,1,0-24-24A24,24,0,0,0,184,168Z" /></svg>
              <input ref={box} className="lk-select-find" value={q} onChange={(e) => typing(e.target.value)} onKeyDown={onBoxKey}
                aria-label="search" aria-controls={listId} />
            </span>
          )}
          {vis.length === 0 && <span style={{ padding: '3px 8px', opacity: 0.6 }}>—</span>}
          {vis.map((i) => [rows[i], i]).map(([r, i]) => (r.header != null ? (
            <span key={i} role="presentation" className="lk-select-off lk-select-group">{r.header}</span>
          ) : (
            <Row key={i} id={`${listId}-${i}`} at={i === at && can(i)} on={i === found} off={r.disabled} title={r.title}
              onAt={() => setAt(i)} onPick={() => choose(i)}>{r.label}</Row>
          )))}
        </List>
      ) : null}
    </>
  )
}

/** How many offers are drawn at once; typing gets to the rest. */
const OFFERS = 200

/**
 * Combo — a text box with what is known on offer under it, narrowed by what is typed:
 *
 *   <Combo className="rl-in" value={v} onChange={setV} options={['a', { value: 'b', hint: 'a word on b' }]} />
 *
 * `onChange(text)` hears what is typed, and what is picked too unless there is an `onPick(text)`. ↑ ↓ choose
 * one, Enter takes it — or, with none chosen, goes to `onEnter` (without one, on to the form). `onLeave` when
 * the box is left. The list opens on an empty box as it is entered, on a filled one once it is typed in or ↓.
 * No search row: the box is it.
 */
export function Combo({ value = '', onChange, options = [], onPick, onEnter, onLeave, ...rest }) {
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState(false)      // since it opened: only then does what is in it narrow the list
  const [at, setAt] = useState(-1)
  const box = useRef(null)
  const menu = useRef(null)
  const listId = useId()
  const text = String(value ?? '')
  const need = typed ? text.trim().toLowerCase() : ''
  const all = options.map((o) => (typeof o === 'string' ? { value: o } : o))
  const vis = need ? all.filter((o) => `${o.value}\n${o.hint || ''}`.toLowerCase().includes(need)) : all
  const shown = open && vis.length > 0 && !(vis.length === 1 && vis[0].value === text)
  const rows = shown ? vis.slice(0, OFFERS) : []
  const shut = () => { setOpen(false); setAt(-1); setTyped(false) }
  const enter = () => { if (!text) setOpen(true) }
  const take = (o) => { (onPick || onChange)(o.value); shut() }
  useEffect(() => { if (at >= 0) document.getElementById(`${listId}-${at}`)?.scrollIntoView?.({ block: 'nearest' }) }, [at])   // eslint-disable-line react-hooks/exhaustive-deps
  const onKeyDown = (e) => {
    if (e.nativeEvent.isComposing) return      // Enter that ends a Hangul syllable is not a press of Enter
    if (e.key === 'Enter') {
      if (rows[at]) { e.preventDefault(); take(rows[at]) }
      else { if (onEnter) { e.preventDefault(); onEnter() } shut() }
    } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && vis.length) {
      e.preventDefault()
      setOpen(true)
      setAt((i) => (e.key === 'ArrowDown' ? Math.min(i + 1, Math.min(vis.length, OFFERS) - 1) : Math.max(i - 1, -1)))
    } else if (e.key === 'Escape' && shown) { e.preventDefault(); e.stopPropagation(); e.nativeEvent.stopPropagation(); shut() }
  }
  return (
    <>
      <input {...rest} ref={box} value={text} role="combobox" autoComplete="off" aria-autocomplete="list"
        aria-expanded={shown} aria-controls={shown ? listId : undefined} aria-activedescendant={rows[at] ? `${listId}-${at}` : undefined}
        onFocus={enter} onClick={enter} onKeyDown={onKeyDown}
        onChange={(e) => { setAt(-1); setTyped(true); setOpen(true); onChange(e.target.value) }}
        onBlur={() => { shut(); onLeave?.() }} />
      {shown ? (
        <List id={listId} anchor={box} menu={menu} shut={shut} n={rows.length} max={420} tall={262}>
          {rows.map((o, i) => (
            <Row key={i} id={`${listId}-${i}`} at={i === at} on={i === at} hint={o.hint} onAt={() => setAt(i)} onPick={() => take(o)}>{o.value}</Row>
          ))}
          {vis.length > OFFERS && <span role="presentation" className="lk-select-off lk-select-group">+{vis.length - OFFERS}</span>}
        </List>
      ) : null}
    </>
  )
}
