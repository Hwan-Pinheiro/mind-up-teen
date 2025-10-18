import React from 'react'
import MoodPicker from '../components/MoodPicker'
import EntryCard from '../components/EntryCard'
import { addEntry, getEntries, updateEntry, addPoints, type DiaryEntry } from '../lib/storage'
import { analyzeEntry } from '../lib/pnl'

export default function Diary() {
  const [text, setText] = React.useState('')
  const [mood, setMood] = React.useState(3)
  const [entries, setEntries] = React.useState<DiaryEntry[]>(getEntries())

  function save() {
    if (!text.trim()) return
    const advice = analyzeEntry(text, mood)
    const entry = addEntry({ text: text.trim(), mood, advice })
    addPoints(5)
    setEntries(getEntries())
    setText('')
  }

  function onHelpful(id: string, helpful: boolean) {
    const updated = entries.map(e => e.id === id ? { ...e, helpful } : e)
    const target = updated.find(e => e.id === id)!
    updateEntry(target)
    if (helpful) addPoints(2)
    setEntries(updated)
  }

  return (
    <div className="space-y-6">
      <section className="card">
        <h2 className="text-xl font-semibold mb-2">Diário Inteligente</h2>
        <p className="text-sm text-brand-700 mb-3">Escreva sobre seu dia. Você receberá uma leitura emocional e uma dica de PNL.</p>
        <div className="mb-2">
          <label className="block text-sm mb-1">Como você está hoje?</label>
          <MoodPicker value={mood} onChange={setMood} />
        </div>
        <textarea
          className="textarea"
          placeholder="Ex.: Hoje me senti frustrado com um trabalho em grupo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="pt-2">
          <button className="btn-primary" onClick={save}>Salvar &amp; analisar</button>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">Suas últimas entradas</h3>
        {entries.length === 0 ? (
          <p className="text-brand-700">Você ainda não escreveu nada. Que tal começar agora?</p>
        ) : (
          entries.map(e => <EntryCard key={e.id} e={e} onHelpful={onHelpful} />)
        )}
      </section>
    </div>
  )
}
