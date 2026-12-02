import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('./api', () => {
  const api = { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() }
  return { default: api }
})

import api from './api'
import { getArticles, getCategories } from './articles'

const backendArticle = {
  id: 'art-1',
  title: 'Crisis energética',
  slug: 'crisis-energetica',
  summary: 'Un resumen',
  content: 'Contenido completo',
  state: 'CDMX',
  published: true,
  authorId: 'u1',
  categoryId: 'c1',
  createdAt: '2024-01-15T10:00:00.000Z',
  updatedAt: '2024-01-15T10:00:00.000Z',
  author: { name: 'Elena Sosa' },
  category: { name: 'POLITICA' },
  images: [{ url: '/uploads/hero.jpeg' }],
}

beforeEach(() => vi.mocked(api.get).mockReset())

describe('getArticles', () => {
  it('mapea el backend article al shape Article', async () => {
    vi.mocked(api.get).mockResolvedValueOnce({ data: [backendArticle] })
    const articles = await getArticles()
    expect(articles).toHaveLength(1)
    const a = articles[0]
    expect(a.id).toBe('art-1')
    expect(a.title).toBe('Crisis energética')
    expect(a.body).toBe('Contenido completo')
    expect(a.author).toBe('Elena Sosa')
    expect(a.tag).toBe('POLITICA')
    expect(a.state).toBe('CDMX')
    expect(a.imageUrl).toBe('/uploads/hero.jpeg')
    expect(a.date).toMatch(/^\d+ \p{L}/u)
  })

  it('usa fallbacks cuando falta categoría/autor/imagen', async () => {
    const minimal = { ...backendArticle, author: undefined, category: undefined, images: undefined, summary: null }
    vi.mocked(api.get).mockResolvedValueOnce({ data: [minimal] })
    const [a] = await getArticles()
    expect(a.author).toBe('Desconocido')
    expect(a.tag).toBe('SIN CATEGORÍA')
    expect(a.imageUrl).toBe('')
    expect(a.summary).toBe('')
  })
})

describe('getCategories', () => {
  it('devuelve la lista de categorías', async () => {
    vi.mocked(api.get).mockResolvedValueOnce({ data: [{ id: 'c1', name: 'POLITICA' }] })
    expect(await getCategories()).toEqual([{ id: 'c1', name: 'POLITICA' }])
  })
})
