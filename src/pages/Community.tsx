import React from 'react'
import { addPost, getPosts, getUser } from '../lib/storage'
import { moderate } from '../lib/moderation'
import MoodPicker from '../components/MoodPicker'

export default function Community() {
  const [text, setText] = React.useState('')
  const [mood, setMood] = React.useState(3)
  const [posts, setPosts] = React.useState(getPosts())
  const user = getUser()!

  function submit() {
    const verdict = moderate(text)
    if (!verdict.ok) {
      alert(verdict.reason || 'Sua mensagem não é permitida.')
      return
    }
    if (!text.trim()) return
    addPost({ text: text.trim(), mood, alias: user.alias || 'Anônimo' })
    setPosts(getPosts())
    setText('')
  }

  return (
    <div className="space-y-6">
      <section className="card">
        <h2 className="text-xl font-semibold mb-2">Comunidade Segura (anônima)</h2>
        <p className="text-sm text-brand-700 mb-3">
          Compartilhe reflexões e aprendizados com respeito. Sem dados pessoais. Moderado por regras automáticas.
        </p>
        <div className="mb-2">
          <label className="block text-sm mb-1">Seu humor no post</label>
          <MoodPicker value={mood} onChange={setMood} />
        </div>
        <textarea className="textarea" placeholder="O que você gostaria de compartilhar?" value={text} onChange={(e) => setText(e.target.value)} />
        <div className="pt-2">
          <button className="btn-primary" onClick={submit}>Publicar</button>
        </div>
        <p className="text-xs text-brand-600 pt-2">Lembrete: se estiver em risco, procure ajuda imediata. Veja <a className="link" href="/ajuda">recursos</a>.</p>
      </section>

      <section className="space-y-3">
        {posts.length === 0 ? <p className="text-brand-700">Ainda sem postagens.</p> :
          posts.map(p => (
            <div key={p.id} className="card">
              <div className="flex items-center justify-between">
                <div className="text-sm text-brand-700">{new Date(p.createdAt).toLocaleString()} · <span className="font-medium">{p.alias}</span></div>
                {typeof p.mood === 'number' && <div className="badge">Humor: {p.mood}</div>}
              </div>
              <p className="mt-2 whitespace-pre-wrap">{p.text}</p>
            </div>
          ))
        }
      </section>
    </div>
  )
}
