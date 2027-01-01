import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import * as P from '@phosphor-icons/react'
import { AVATAR_ICON_MAP, avatarFor } from '../components/Avatar.jsx'
import Icon, { ICONS, PICKER_ICONS, iconText, searchIcons } from '../icons.jsx'

const ADDED = `baby acorn android-logo brackets-angle bug cactus car castle-turret cat chart-scatter code
discord-logo dog finn-the-human flying-saucer github-logo guitar hand-palm hands-clapping linux-logo
mask-happy moon music-note nuclear-plant paw-print pencil-line person-arms-spread radioactive reddit-logo
robot rocket shrimp skull smiley-wink smiley spiral star yarn binary number-zero number-one number-two
number-three number-four eye bomb bowl-food game-controller arrow-fat-right play intersect-square
lego-smiley`.split(/\s+/)
const GONE = ['microscope', 'anchor', 'basketball', 'football', 'soccer-ball', 'tennis-ball', 'barbell']

describe('icon set', () => {
  it('has every icon that waits in icons-more.js, and draws an empty box of its size until then', async () => {
    const more = await import('../icons-more.js')
    const all = [...new Set([...Object.values(ICONS), ...Object.values(AVATAR_ICON_MAP)])]
    const late = all.filter((C) => /Icon$/.test(C.displayName) && !Object.values(P).includes(C)).map((C) => C.displayName.replace(/Icon$/, ''))
    expect(late.length).toBeGreaterThan(150)
    expect(late.filter((n) => !more[n])).toEqual([])
    expect(renderToStaticMarkup(<Icon name="acorn" size={19} />)).toMatch(/^<svg[^>]*width="19"[^>]*><\/svg>$/)
  })
  it('registers + offers every requested icon', () => {
    const missing = ADDED.filter((n) => !ICONS[n])
    const unpickable = ADDED.filter((n) => !PICKER_ICONS.includes(n))
    expect({ missing, unpickable }).toEqual({ missing: [], unpickable: [] })
  })
  it('drops the removed icons everywhere', () => {
    expect(GONE.filter((n) => ICONS[n] || PICKER_ICONS.includes(n))).toEqual([])
  })
  it('offers the faces (jungwoo, soomi, tony) to pick, and never deals one', () => {
    expect(PICKER_ICONS).toEqual(expect.arrayContaining(['jungwoo', 'soomi', 'tony']))
    const dealt = Array.from({ length: 5000 }, (_, i) => avatarFor(`user${i}`).profile_shape)
    expect(dealt.filter((n) => ICONS[n].face)).toEqual([])
    expect(new Set(dealt).size).toBe(PICKER_ICONS.length - 3)
  })
  it('keeps horse/timer (sports is only a secondary tag)', () => {
    expect(PICKER_ICONS).toEqual(expect.arrayContaining(['horse', 'timer']))
  })
  it('searches by phosphor tags, not just the name', () => {
    expect(searchIcons('nut')).toContain('acorn')
    expect(searchIcons('infant')).toContain('baby')
    expect(searchIcons('ufo')).toContain('flying-saucer')
    expect(searchIcons('')).toEqual(PICKER_ICONS)
  })
  it('draws txt: names as letters, not the unknown-icon X', () => {
    expect(['txt:vg', 'txt:a-b!', 'txt:ABCDE', 'txt:', 'vg'].map(iconText)).toEqual(['VG', 'AB', 'ABCD', '', ''])
    const rows = (n) => [...renderToStaticMarkup(<Icon name={n} size={19} />).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1])
    expect(rows('txt:VGA')).toEqual(['VGA'])
    expect(rows('txt:HVPS')).toEqual(['HV', 'PS'])
  })
  it('draws box: numbers as Phosphor numbers, and past 9 as letter-icon digits', () => {
    const svg = (n) => renderToStaticMarkup(<Icon name={n} size={19} />)
    expect(svg('box:1')).toBe(renderToStaticMarkup(<P.NumberOne size={19} weight="bold" color="currentColor" viewBox="28 28 200 200" />))
    expect(svg('box:1')).toContain('viewBox="28 28 200 200"')
    expect(svg('box:12')).toBe(svg('txt:12'))
  })
})
