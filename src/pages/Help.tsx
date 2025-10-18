import React from 'react'

export default function Help() {
  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Precisa de ajuda agora?</h1>
      <p className="text-brand-800">
        Este app é educacional e não substitui profissionais de saúde. Se você estiver em risco, procure ajuda imediata:
      </p>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Fale com um adulto de confiança (família, escola) ou um profissional de saúde mental.</li>
        <li>Use os serviços de emergência do seu país/estado.</li>
        <li>Se estiver no Brasil, você pode ligar 188 (CVV) — serviço gratuito e 24h.</li>
      </ul>
      <p className="text-sm text-brand-700 mt-3">
        Em caso de conteúdo inapropriado na comunidade, não interaja e sinalize aos responsáveis pelo projeto.
      </p>
    </div>
  )
}
