import type { Advice } from './storage'

const PRESUPPOSITIONS: Record<string, string> = {
  'O mapa não é o território': 'O que percebemos é apenas um mapa da realidade. Mudar a perspectiva pode abrir novas opções.',
  'Não existe fracasso, apenas feedback': 'Resultados inesperados são informação para ajustar a rota.',
  'As pessoas fazem o melhor que podem': 'Dado o que têm no momento, as escolhas visam alguma intenção positiva.',
  'Se algo não funciona, faça diferente': 'Flexibilidade gera novas possibilidades.',
  'Todo comportamento tem uma intenção positiva': 'Buscar a intenção ajuda a transformar o comportamento.',
  'Corpo e mente formam um sistema': 'Mudar a respiração/postura pode mudar o estado emocional.'
}

const negative = /(triste|chatead[oa]|frustrad[oa]|raiva|ansios[oa]|nervos[oa]|culp[ao]|cansad[oa]|sozinh[oa]|medo)/i
const positive = /(feliz|animad[oa]|empolgad[oa]|orgulh[oa]|calm[oa]|gratid[aã]o|bem)/i

export function analyzeEntry(text: string, mood: number): Advice {
  const t = text.toLowerCase()
  let presupposition: string = 'O mapa não é o território'
  let tip = 'Experimente listar 2 outras interpretações possíveis para a situação.'
  let emotionalInterpretation = 'Percebo um tom neutro.'

  if (negative.test(t) || mood <= 2) {
    if (/sempre|nunca|ningu[eé]m|tudo|nada/.test(t)) {
      presupposition = 'O mapa não é o território'
      tip = 'Note generalizações (ex.: "sempre", "nunca"). Substitua por fatos específicos e verifique exceções.'
    } else if (/n[aã]o consigo|imposs[ií]vel|n[aã]o sei|n[aã]o d[aá]/.test(t)) {
      presupposition = 'Não existe fracasso, apenas feedback'
      tip = 'Transforme o obstáculo em experimento: “O que posso ajustar nos próximos 2 passos curtos?”'
    } else if (/culpa|culpad[oa]/.test(t)) {
      presupposition = 'Todo comportamento tem uma intenção positiva'
      tip = 'Pergunte-se: “Qual necessidade eu estava tentando atender?” e busque uma forma mais saudável de atendê-la.'
    } else if (/ansios[oa]|medo|p[aâ]nico/.test(t)) {
      presupposition = 'Corpo e mente formam um sistema'
      tip = 'Faça 1 minuto de respiração 4-4-4 (inspire 4s, segure 4s, expire 4s) e reavalie a situação.'
    } else {
      presupposition = 'Se algo não funciona, faça diferente'
      tip = 'Liste 1 ação pequena que você pode testar hoje para mudar o cenário.'
    }
    emotionalInterpretation = 'Parece haver incômodo ou frustração.'
  } else if (positive.test(t) || mood >= 4) {
    presupposition = 'As pessoas fazem o melhor que podem'
    tip = 'Agradeça a alguém envolvido e registre o que funcionou para repetir no futuro.'
    emotionalInterpretation = 'O tom parece positivo/animado.'
  }

  return {
    emotionalInterpretation,
    tip,
    presupposition
  }
}

export function presuppositionsList() {
  return Object.entries(PRESUPPOSITIONS).map(([title, desc]) => ({ title, desc }))
}
