import { describe, expect, it } from 'vitest'
import { sortByNameLocale } from './list-sort.helpers'

describe('sortByNameLocale', () => {
  it('ordena em ordem ascendente', () => {
    const input = [{ name: 'Zulu' }, { name: 'Alpha' }, { name: 'Beta' }]

    const out = sortByNameLocale(input, 'asc')

    expect(out.map((item) => item.name)).toEqual(['Alpha', 'Beta', 'Zulu'])
  })

  it('ordena em ordem descendente sem mutar array original', () => {
    const input = [{ name: 'Ana' }, { name: 'Bruno' }, { name: 'Carlos' }]

    const out = sortByNameLocale(input, 'desc')

    expect(out.map((item) => item.name)).toEqual(['Carlos', 'Bruno', 'Ana'])
    expect(input.map((item) => item.name)).toEqual(['Ana', 'Bruno', 'Carlos'])
  })
})
