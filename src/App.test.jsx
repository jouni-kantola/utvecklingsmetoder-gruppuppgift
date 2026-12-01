import { fireEvent, render, screen } from '@testing-library/react'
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

test('lägger till en medlem sist i listan och tömmer fältet', () => {
  render(<App />)
  const namn = screen.getByLabelText('Namn')

  fireEvent.change(namn, { target: { value: 'Gunnel' } })
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till' }))
  fireEvent.change(namn, { target: { value: 'Bertil' } })
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till' }))

  const medlemmar = screen.getAllByRole('listitem').map((li) => li.textContent)
  expect(medlemmar).toEqual(['Gunnel', 'Bertil'])
  expect(namn.value).toBe('')
})

test('lägger inte till ett tomt namn', () => {
  render(<App />)
  fireEvent.change(screen.getByLabelText('Namn'), { target: { value: '   ' } })
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till' }))
  expect(screen.queryAllByRole('listitem')).toEqual([])
})
