import React from 'react'
import { addBadge, addPoints } from '../lib/storage'

function Card({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        {action}
      </div>
      <div className="mt-2">{children}</div>
    </div>
  )
}

export default function Games() {
  return (
    <div className="space-y-6">
      <Card title="Reframe Challenge">
        <ReframeGame />
      </Card>
      <Card title="Respiração 4-4-4 (1 minuto)">
        <BreathGame />
      </Card>
      <Card title="Belief Detective">
        <BeliefGame />
      </Card>
    </div>
  )
}

function ReframeGame() {
  const samples = [
    'Eu sempre erro na frente da turma.',
    'Nunca vou conseguir terminar esse trabalho.',
    'Ninguém gosta de mim no grupo.',
    'Eu não sou bom em esportes.'
  ]
  const [idx, setIdx] = React.useState(0)
  const [text, setText] = React.useState('')
  const [result, setResult] = React.useState<string | null>(null)

  function check() {
    const t = text.toLowerCase()
    const positiveMarkers = ['posso', 'vou tentar', 'aprendi', 'melhor', 'oportunidade', 'passo', 'opção', 'exceção']
    const ok = positiveMarkers.some(m => t.includes(m))
    setResult(ok ? 'Ótima reestruturação! +5 pontos ⭐' : 'Tente transformar em possibilidade concreta (ex.: “posso dar um próximo passo”).')
    if (ok) {
      addPoints(5)
      addBadge('Reframer')
    }
  }

  return (
    <div>
      <p className="text-sm text-brand-700">Reestruture a frase abaixo para algo mais útil e específico.</p>
      <div className="mt-2 p-3 bg-brand-50 rounded-xl border border-brand-100">{samples[idx]}</div>
      <textarea className="textarea mt-2" placeholder="Como você reescreveria?" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="flex gap-2">
        <button className="btn-primary" onClick={check}>Avaliar</button>
        <button className="btn-ghost" onClick={() => { setIdx((idx + 1) % samples.length); setText(''); setResult(null) }}>Trocar frase</button>
      </div>
      {result && <div className="mt-2 text-brand-800">{result}</div>}
    </div>
  )
}

function BreathGame() {
  const [running, setRunning] = React.useState(false)
  const [seconds, setSeconds] = React.useState(60)
  React.useEffect(() => {
    if (!running) return
    if (seconds === 0) { setRunning(false); addPoints(5); addBadge('Breather'); return }
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [running, seconds])

  const phase = seconds % 12 // 4 inspire, 4 segure, 4 expire
  let label = 'Inspire (4)'
  if (phase < 4) label = 'Inspire'
  else if (phase < 8) label = 'Segure'
  else label = 'Expire'

  return (
    <div>
      <p className="text-sm text-brand-700">Siga o ciclo: inspire 4s, segure 4s, expire 4s. Complete 1 minuto para ganhar pontos.</p>
      <div className="mt-2 flex items-center gap-3">
        <button className="btn-primary" onClick={() => { setRunning(true); setSeconds(60) }} disabled={running}>Iniciar</button>
        <div className="badge">Tempo: {seconds}s</div>
        <div className="badge">Fase: {label}</div>
      </div>
    </div>
  )
}

function BeliefGame() {
  const items = [
    { s: 'Se eu errar, posso aprender e ajustar.', ok: true },
    { s: 'Eu nunca acerto nada.', ok: false },
    { s: 'Posso pedir ajuda e dividir em passos.', ok: true },
    { s: 'Isso é impossível para mim.', ok: false }
  ]
  const [score, setScore] = React.useState(0)
  const [idx, setIdx] = React.useState(0)
  const cur = items[idx]

  function pick(choice: 'limitante' | 'fortalecedora') {
    const correct = (choice === 'fortalecedora') === cur.ok
    setScore((s) => s + (correct ? 1 : 0))
    if (idx === items.length - 1) {
      if (score + (correct ? 1 : 0) >= 3) {
        addPoints(5)
        addBadge('Belief Detective')
      }
    }
    setIdx((i) => Math.min(i + 1, items.length - 1))
  }

  return (
    <div>
      <p className="text-sm text-brand-700">Classifique se a frase é limitante ou fortalecedora.</p>
      <div className="mt-2 p-3 bg-brand-50 rounded-xl border border-brand-100">{cur.s}</div>
      <div className="mt-2 flex gap-2">
        <button className="btn-ghost" onClick={() => pick('limitante')}>Limitante</button>
        <button className="btn-ghost" onClick={() => pick('fortalecedora')}>Fortalecedora</button>
      </div>
      <div className="mt-2 text-sm">Pontuação: {score}/{items.length}</div>
    </div>
  )
}
