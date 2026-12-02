import { describe, it, expect } from 'vitest'
import { variantUrl, variantSrcset } from './variants'

describe('variantUrl', () => {
  it('construye la URL de variante', () => {
    expect(variantUrl('/uploads/a.jpeg', 960)).toBe('/uploads/a.jpeg/960')
    expect(variantUrl('/uploads/a.jpeg', 640)).toBe('/uploads/a.jpeg/640')
  })

  it('devuelve cadena vacía para URL vacía', () => {
    expect(variantUrl('', 960)).toBe('')
  })
})

describe('variantSrcset', () => {
  it('genera srcset con los 4 anchos permitidos', () => {
    const srcset = variantSrcset('/uploads/hero.jpeg')
    expect(srcset).toContain('/uploads/hero.jpeg/640 640w')
    expect(srcset).toContain('/uploads/hero.jpeg/960 960w')
    expect(srcset).toContain('/uploads/hero.jpeg/1280 1280w')
    expect(srcset).toContain('/uploads/hero.jpeg/1600 1600w')
  })

  it('devuelve cadena vacía para URL vacía', () => {
    expect(variantSrcset('')).toBe('')
  })
})
