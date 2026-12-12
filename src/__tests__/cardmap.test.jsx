/** CardMap: drawn without `links` (the default) it settles — a fresh [] default looped the layout effect. */
import { describe, it, expect, beforeAll } from 'vitest'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import CardMap from '../components/CardMap.jsx'

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  globalThis.ResizeObserver ??= class { observe() {} disconnect() {} }
})

describe('CardMap', () => {
  it('draws cards with no links and no cards prop changes, without looping', () => {
    const el = document.createElement('div')
    const root = createRoot(el)
    const cards = [{ id: 'a', col: 'x', title: 'A', value: 'v' }]
    expect(() => act(() => root.render(<CardMap columns={[{ key: 'x', title: 'X' }]} cards={cards} />))).not.toThrow()
    expect(el.querySelectorAll('.cm-card').length).toBe(1)
    act(() => root.unmount())
  })
})
