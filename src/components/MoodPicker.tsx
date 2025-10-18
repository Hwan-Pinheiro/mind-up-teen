import React from 'react'

const MOODS = [
  { v: 1, label: '😢' },
  { v: 2, label: '😞' },
  { v: 3, label: '😐' },
  { v: 4, label: '🙂' },
  { v: 5, label: '😃' },
]

export default function MoodPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex gap-2">
      {MOODS.map(m => (
        <button
          key={m.v}
          type="button"
          onClick={() => onChange(m.v)}
          className={`h-10 w-10 rounded-xl border ${value === m.v ? 'bg-brand-100 border-brand-400' : 'border-brand-200 hover:bg-brand-50'}`}
          aria-label={`Humor ${m.v}`}
        >
          <span className="text-xl">{m.label}</span>
        </button>
      ))}
    </div>
  )
}
