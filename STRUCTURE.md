# Arquitetura e Estrutura do Projeto (`meu-bot`)

Este documento descreve a organização de pastas, a responsabilidade de cada arquivo e o fluxo de execução do bot desenvolvido em **TypeScript + discord.js**.

---

## 1. Visão Geral da Árvore de Diretórios

```text
meu-bot/
├── src/
│   ├── commands/              # Definição e lógica de execução dos Slash Commands
│   │   └── ping.ts
│   ├── events/                # Ouvintes (listeners) de eventos do Gateway do Discord
│   │   ├── ready.ts
│   │   └── interactionCreate.ts
│   ├── scripts/               # Scripts utilitários executados fora do loop principal do bot
│   │   └── deploy-commands.ts
│   ├── structures/            # Classes base, interfaces e tipagens customizadas
│   │   └── BotClient.ts
│   ├── config/                # Configurações globais e validação de ambiente
│   │   └── env.ts
│   └── index.ts               # Ponto de entrada (Entrypoint): inicializa o client e conecta ao Discord
├── .env                       # Variáveis de ambiente reais (NÃO versionar)
├── .env.example               # Modelo de variáveis de ambiente para referência no Git
├── .gitignore                 # Arquivos e pastas ignorados pelo controle de versão
├── package.json               # Dependências e scripts de execução (dev, build, start, deploy)
└── tsconfig.json              # Configurações do compilador TypeScript