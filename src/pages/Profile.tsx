import React from 'react'
import { getBadges, getPoints, getUser, setUser } from '../lib/storage'
import MoodPicker from '../components/MoodPicker'

export default function Profile() {
  const u = getUser()!
  const [name, setName] = React.useState(u.name)
  const [age, setAge] = React.useState<number>(u.age)
  const [interests, setInterests] = React.useState(u.interests.join(', '))
  const [alias, setAlias] = React.useState(u.alias)
  const [todayMood, setTodayMood] = React.useState(3)

  function save(e: React.FormEvent) {
    e.preventDefault()
    setUser({ name, age, alias, interests: interests.split(',').map(s => s.trim()).filter(Boolean) })
    alert('Perfil atualizado!')
  }

  const points = getPoints()
  const badges = getBadges()

  return (
    <div className="space-y-6">
      <section className="card">
        <h2 className="text-xl font-semibold mb-2">Seu Perfil</h2>
        <form onSubmit={save} className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-1">Nome</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-1">Idade</label>
            <input className="input" type="number" min={10} max={19} value={age} onChange={(e) => setAge(Number(e.target.value))} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm mb-1">Interesses</label>
            <input className="input" value={interests} onChange={(e) => setInterests(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-1">Apelido (comunidade)</label>
            <input className="input" value={alias} onChange={(e) => setAlias(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-1">Humor do dia</label>
            <MoodPicker value={todayMood} onChange={setTodayMood} />
          </div>
          <div className="sm:col-span-2 pt-2">
            <button className="btn-primary" type="submit">Salvar</button>
          </div>
        </form>
      </section>

      <section className="card">
        <h3 className="text-lg font-semibold mb-2">Progresso</h3>
        <div className="flex items-center gap-3">
          <div className="badge">⭐ Pontos: {points}</div>
          <div className="badge">🏆 Badges: {badges.length}</div>
        </div>
        <div className="mt-3 flex gap-2 flex-wrap">
          {badges.map((b, i) => (
            <span key={i} className="badge">{b}</span>
          ))}
          {badges.length === 0 && <p className="text-brand-700">Você ainda não ganhou badges. Experimente os jogos!</p>}
        </div>
      </section>
    </div>
  )
}
