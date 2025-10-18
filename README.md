# Mind Up Teen — Protótipo (React + Vite + TS + Tailwind)

Protótipo navegável para validar fluxos do app **Mind Up Teen** (diário com IA, PNL, jogos educativos, comunidade segura e perfil emocional).

> ⚠️ **Aviso importante:** este protótipo é **educacional** e não substitui apoio psicológico profissional. Em situações de risco, procure ajuda imediatamente (serviços de emergência locais).

## Como rodar

```bash
# Requisitos: Node.js 18+
npm install
npm run dev
```

Acesse o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Estrutura das telas
- **Login/Onboarding:** cria perfil básico (nome, idade, interesses, alias).
- **Diário Inteligente:** escreve, analisa e gera dica de PNL (heurística local).
- **Linha do Tempo:** histórico de entradas, gráfico simples de humor e feedback de utilidade.
- **Jogos PNL:** mini-jogos "Reframe", "Respiração guiada" e "Belief Detective".
- **Comunidade Segura:** postagens anônimas moderadas por regras locais (sem backend).
- **Perfil Emocional:** editar dados, definir humor do dia, ver pontos e badges.

## Tecnologias
- React 18, TypeScript, Vite 5
- TailwindCSS (UI rápida)
- React Router 6
- Armazenamento local: `localStorage` (sem backend).

## Limites
- "IA" neste protótipo é **heurística local** (sem chamadas externas).
- Sem autenticação real; conteúdo fica no navegador do usuário.
- Comunidade é local e não persiste entre dispositivos.

## Próximos passos (sugestão)
- Conectar um serviço de autenticação (ex.: Firebase/Auth0).
- Backend para armazenamento seguro e moderação.
- Modelos de IA/LLM com guardrails e avaliação humana.
- Avaliação ética/psicológica com especialistas.
