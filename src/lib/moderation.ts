/**
 * Moderação simples, local e não definitiva.
 * - Bloqueia termos de ódio ou risco.
 * - Para casos de risco à vida, instrui a procurar ajuda imediata.
 */
type Verdict = { ok: boolean; severity: 'warn' | 'block'; reason?: string }

const BLOCKLIST = [
  'suicid', 'matar', 'me matar', 'me cortar', 'odiar', 'se odiar', 'morrer',
  'racista', 'homofob', 'transfob', 'nazist', 'violentar'
]

export function moderate(text: string): Verdict {
  const t = text.toLowerCase()
  if (BLOCKLIST.some((w) => t.includes(w))) {
    if (t.includes('suicid') || t.includes('me matar') || t.includes('morrer') || t.includes('me cortar')) {
      return {
        ok: false,
        severity: 'block',
        reason: 'Mensagem indica risco à vida. Procure ajuda imediata. Se estiver no Brasil, ligue 188 (CVV).'
      }
    }
    return { ok: false, severity: 'block', reason: 'Conteúdo viola as regras de convivência.' }
  }
  return { ok: true, severity: 'warn' }
}
