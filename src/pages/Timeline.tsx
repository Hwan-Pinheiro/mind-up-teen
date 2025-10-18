import React from 'react'
import Sparkline from '../components/Sparkline'
import { getEntries } from '../lib/storage'
import EntryCard from '../components/EntryCard'

export default function Timeline() {
  const [entries, setEntries] = React.useState(getEntries())

  return (
    <div className="space-y-6">
      <section className="card">
        <h2 className="text-xl font-semibold mb-2">Linha do tempo</h2>
        <p className="text-sm text-brand-700 mb-3">Evolução do seu humor ao longo do tempo (1 = triste, 5 = feliz).</p>
        <Sparkline data={[...entries].reverse().map(e => e.mood)} />
      </section>

      <section className="space-y-3">
        {entries.length === 0 ? <p className="text-brand-700">Sem entradas por enquanto.</p> :
          entries.map(e => <EntryCard key={e.id} e={e} onHelpful={() => {
            // reload from localStorage to reflect updates
            setEntries(getEntries())
          }} />)
        }
      </section>
    </div>
  )
}
