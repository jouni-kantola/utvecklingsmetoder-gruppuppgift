import { useState } from 'react'

export default function App() {
  const [namn, setNamn] = useState('')
  const [medlemmar, setMedlemmar] = useState([])

  function laggTill(event) {
    // stoppar webbläsaren från att ladda om sidan
    event.preventDefault()
    if (namn.trim() === '') return
    setMedlemmar([...medlemmar, namn.trim()])
    setNamn('')
  }

  return (
    <main>
      <h1>Hej världen!</h1>
      <p>Ett exempel på flödet från issue till main.</p>

      <form onSubmit={laggTill}>
        <label htmlFor="namn">Namn</label>
        <input id="namn" value={namn} onChange={(event) => setNamn(event.target.value)} />
        <button type="submit">Lägg till</button>
      </form>

      <ul>
        {medlemmar.map((medlem, index) => (
          <li key={index}>{medlem}</li>
        ))}
      </ul>
    </main>
  )
}
