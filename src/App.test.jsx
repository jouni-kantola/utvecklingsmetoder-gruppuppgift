import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App.jsx'

test('visar hälsningen som rubrik', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: 'Hej världen!' })).toBeDefined()
})

test('visar vad sidan är till för', () => {
  render(<App />)
  expect(screen.getByText('Ett exempel på flödet från issue till main.')).toBeDefined()
})
