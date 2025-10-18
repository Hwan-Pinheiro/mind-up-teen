import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { setUser } from '../lib/storage'

export default function Login() {
  const [name, setName] = React.useState('')
  const [age, setAge] = React.useState<number>(14)
  const [interests, setInterests] = React.useState('música, jogos, esportes')
  const [alias, setAlias] = React.useState('StarTeen')
  const navigate = useNavigate()
  const location = useLocation() as any

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const user = setUser({
      name: name.trim() || 'Usuário',
      age: Number(age) || 14,
      alias: alias.trim() || 'Teen',
      interests: interests.split(',').map(s => s.trim()).filter(Boolean)
    })
    const dest = location.state?.from?.pathname || '/'
    navigate(dest, { replace: true })
  }

  return (
    <div className="max-w-xl mx-auto card">
      <h1 className="text-2xl font-semibold mb-3">Criar perfil</h1>
      <p className="text-brand-700 mb-4">Bem-vindo! Crie um perfil rápido para começar.</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Nome</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Idade</label>
          <input className="input" type="number" min={10} max={19} value={age} onChange={(e) => setAge(Number(e.target.value))} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Interesses (separados por vírgula)</label>
          <input className="input" value={interests} onChange={(e) => setInterests(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm mb-1">Apelido (p/ comunidade)</label>
          <input className="input" value={alias} onChange={(e) => setAlias(e.target.value)} />
        </div>
        <div className="pt-2 flex gap-2">
          <button className="btn-primary" type="submit">Começar</button>
        </div>
        <p className="text-xs text-brand-600 pt-2">Este protótipo guarda seus dados apenas neste navegador (localStorage).</p>
      </form>
    </div>
  )
}
