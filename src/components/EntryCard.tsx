import React from 'react'
import type { DiaryEntry } from '../lib/storage'

export default function EntryCard({ e, onHelpful }: { e: DiaryEntry; onHelpful?: (id: string, helpful: boolean) => void }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-brand-700">{new Date(e.createdAt).toLocaleString()}</div>
        <div className="badge">Humor: {e.mood}</div>
      </div>
      <p className="whitespace-pre-wrap">{e.text}</p>

      {e.advice && (
        <div className="mt-4 p-3 rounded-xl bg-brand-50 border border-brand-100">
          <div className="text-sm text-brand-900"><strong>Leitura emocional:</strong> {e.advice.emotionalInterpretation}</div>
          <div className="text-sm"><strong>Pressuposto PNL:</strong> {e.advice.presupposition}</div>
          <div className="mt-1"><strong>Dica:</strong> {e.advice.tip}</div>
        </div>
      )}

      {typeof e.helpful === 'boolean' ? (
        <div className="mt-3 text-sm text-brand-700">Feedback: {e.helpful ? 'Foi útil ✅' : 'Não ajudou muito ❌'}</div>
      ) : (
        <div className="mt-3 flex gap-2">
          <button className="btn-primary" onClick={() => onHelpful?.(e.id, true)}>Foi útil</button>
          <button className="btn-ghost" onClick={() => onHelpful?.(e.id, false)}>Não muito</button>
        </div>
      )}
    </div>
  )
}
