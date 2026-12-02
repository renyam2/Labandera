import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import TagBadge from './TagBadge'

describe('TagBadge', () => {
  it('renderiza la etiqueta', () => {
    render(<TagBadge tag="POLITICA" />)
    expect(screen.getByText('POLITICA')).toBeInTheDocument()
  })
})
