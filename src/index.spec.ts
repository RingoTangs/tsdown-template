import { describe, expect, it } from 'vitest'

import { fn, sum } from './index'

describe('sum', () => {
  it.each([
    [1, 2, 3],
    [-1, -2, -3],
    [0, 5, 5],
    [-2, 2, 0],
  ])('adds %i and %i to get %i', (a, b, expected) => {
    expect(sum(a, b)).toBe(expected)
  })
})

describe('fn', () => {
  it.each([
    ['hello', 's+hello'],
    ['', 's+'],
  ])('prefixes "%s" with s+', (input, expected) => {
    expect(fn(input)).toBe(expected)
  })
})
