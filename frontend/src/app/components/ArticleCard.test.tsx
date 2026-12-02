import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ArticleCard from './ArticleCard'
import type { Article } from '../types'

const article: Article = {
  id: 'art-1',
  title: 'Crisis energética',
  summary: 'Un resumen',
  body: 'Contenido',
  author: 'Elena Sosa',
  date: '15 JAN 2024',
  tag: 'POLITICA',
  state: 'CDMX',
  imageUrl: '/uploads/hero.jpeg',
}

function renderCard(onArticle = vi.fn()) {
  return render(
    <MemoryRouter>
      <ArticleCard
        article={article}
        isHighlighted={false}
        onPointerEnter={() => {}}
        onPointerLeave={() => {}}
        onArticle={onArticle}
      />
    </MemoryRouter>
  )
}

describe('ArticleCard', () => {
  it('renderiza título, estado y tag', () => {
    renderCard()
    expect(screen.getByText('Crisis energética')).toBeInTheDocument()
    expect(screen.getByText('CDMX')).toBeInTheDocument()
  })

  it('enlace apunta al artículo', () => {
    const { container } = renderCard()
    const link = container.querySelector('a[href="/article/art-1"]')
    expect(link).not.toBeNull()
  })

  it('llama onArticle al click', () => {
    const onArticle = vi.fn()
    const { container } = renderCard(onArticle)
    const link = container.querySelector('a[href="/article/art-1"]')!
    fireEvent.click(link)
    expect(onArticle).toHaveBeenCalledWith(article)
  })
})
