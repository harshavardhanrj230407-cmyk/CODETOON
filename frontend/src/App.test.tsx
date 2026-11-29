import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App Shell & Navigation', () => {
  it('renders the brand title CODETOON', () => {
    render(<App />)
    expect(screen.getByText('CODETOON')).toBeDefined()
  })

  it('renders navigation links to core sections', () => {
    render(<App />)
    expect(screen.getByText('Studio')).toBeDefined()
    expect(screen.getByText('Detective')).toBeDefined()
    expect(screen.getByText('Arena')).toBeDefined()
    expect(screen.getByText('AI Mentor')).toBeDefined()
  })
})
