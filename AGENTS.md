# AGENTS.md — Pistas para agentes (Codex/LLMs)

## Scripts
- `npm run dev` — iniciar o app
- `npm run build` — build de produção
- `npm run preview` — servir build

## Convenções
- TypeScript estrito (`strict: true`).
- UI com Tailwind; evitar lib pesada de chart.
- Manter textos e dicas acessíveis para adolescentes.
- Evitar jargão técnico; usar exemplos práticos.

## Tarefas
- [ ] Substituir heurísticas de PNL (src/lib/pnl.ts) por chamadas a um endpoint de IA.
- [ ] Implementar autenticação real e storage seguro.
- [ ] Expandir moderação com serviço especializado + revisão humana.
- [ ] Internacionalização (i18n) pt/en/es.
