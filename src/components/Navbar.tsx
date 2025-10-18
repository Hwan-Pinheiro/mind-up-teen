import { Link, NavLink, useNavigate } from 'react-router-dom'
import { getPoints, getUser } from '../lib/storage'
import React from 'react'

export default function Navbar() {
  const user = getUser()
  const points = getPoints()
  const navigate = useNavigate()

  return (
    <header className="bg-white/70 backdrop-blur sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white font-bold">MU</span>
          <span className="font-semibold">Mind Up Teen</span>
        </Link>
        <nav className="ml-auto hidden sm:flex gap-2">
          <NavLink to="/" className={({isActive}) => (isActive ? 'btn-ghost underline' : 'btn-ghost')}>Diário</NavLink>
          <NavLink to="/timeline" className={({isActive}) => (isActive ? 'btn-ghost underline' : 'btn-ghost')}>Linha do tempo</NavLink>
          <NavLink to="/games" className={({isActive}) => (isActive ? 'btn-ghost underline' : 'btn-ghost')}>Jogos</NavLink>
          <NavLink to="/community" className={({isActive}) => (isActive ? 'btn-ghost underline' : 'btn-ghost')}>Comunidade</NavLink>
          <NavLink to="/profile" className={({isActive}) => (isActive ? 'btn-ghost underline' : 'btn-ghost')}>Perfil</NavLink>
          <NavLink to="/ajuda" className={({isActive}) => (isActive ? 'btn-ghost underline' : 'btn-ghost')}>Ajuda</NavLink>
        </nav>
        <div className="ml-2">
          {user ? (
            <button
              className="btn-primary"
              onClick={() => navigate('/profile')}
              title="Seu perfil"
            >
              {user.alias || user.name} · ⭐ {points}
            </button>
          ) : (
            <NavLink to="/login" className="btn-primary">Entrar</NavLink>
          )}
        </div>
      </div>
    </header>
  )
}
