import React from 'react'

export default function Sparkline({ data, width=320, height=60 }: { data: number[]; width?: number; height?: number }) {
  if (!data.length) return null
  const min = Math.min(...data)
  const max = Math.max(...data)
  const stepX = width / (data.length - 1 || 1)
  const norm = (v: number) => {
    if (max === min) return height / 2
    return height - ((v - min) / (max - min)) * height
  }
  const d = data.map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * stepX} ${norm(v)}`).join(' ')

  return (
    <svg width={width} height={height} className="rounded-lg bg-brand-50 border border-brand-100">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
