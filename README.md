# Contato Seguro — teste front-end

CRUD de **autores** e **livros** com [Ant Design](https://ant.design/), [Vite](https://vite.dev/), **TypeScript**, persistência no navegador (**IndexedDB** via [localForage](https://localforage.github.io/localForage/)) e datas com [Dayjs](https://day.js.org/).

**Demo online**: <https://front-end-library-test1.vercel.app/> (deploy contínuo na Vercel a partir da branch `main`).

O enunciado original está em [teste-frontend-contato-seguro-2026.md](./teste-frontend-contato-seguro-2026.md).

## Sumário

- [Demo online](#demo-online)
- [Como esse projeto foi feito?](#como-esse-projeto-foi-feito)
- [Como subir o projeto](#como-subir-o-projeto)
- [Como rodar os testes (Vitest e Cypress)](#como-rodar-os-testes-vitest-e-cypress)
- [Diferenciais adotados](#diferenciais-adotados)
- [Recursos extras de UX](#recursos-extras-de-ux)

## Demo online

O projeto está publicado em **<https://front-end-library-test1.vercel.app/>**, servido pela Vercel a partir da branch `main` deste repositório. Cada `git push` para `main` dispara um novo build automático.

Como toda a persistência acontece no **IndexedDB do próprio navegador** (via `localForage`), cada pessoa que abrir o link tem a sua própria base local — autores e livros cadastrados ficam só no navegador de quem cadastrou, não há servidor por trás.

## Como esse projeto foi feito?

Este projeto foi desenvolvido com o apoio de uma **skill que foi criada** especificamente para este teste: [`falcoski-types-first`](./.agents/skills/falcoski-types-first/SKILL.md). A skill **não é** um recurso do Cursor nem vem de terceiros — é um conjunto de instruções de arquitetura que criei para guiar a geração de código dentro do escopo deste desafio.

Ela foi construída a partir de dois insumos:

1. O **enunciado do teste** ([`teste-frontend-contato-seguro-2026.md`](./teste-frontend-contato-seguro-2026.md)), que define modelo de dados (autor, livro), funcionalidades e restrições (Vite, Ant Design, Dayjs, IndexedDB, sem meta-frameworks).
2. O artigo **["Arquiteturas de software: evolução e boas práticas"](https://leonardo-falcoski-blog.vercel.app/blog/3-arquiteturas-de-software-evolucao-e-boas-praticas)**, que propõe uma abordagem *types-first* com separação clara entre `types → services → helpers → components → pages`.

Na prática, a skill traduz os princípios do artigo para o escopo deste teste (sem API REST, persistência via `localForage`), fixa a estrutura de pastas em `src/` e define a ordem de trabalho: **tipos primeiro**, depois serviços, helpers, componentes e por fim páginas. O arquivo fica em [`.agents/skills/`](./.agents/skills/) seguindo a convenção de *agent skills* — ou seja, é uma instrução pensada para ser lida por um agente de IA (foi assim que o projeto foi construído), não um módulo de código executado em runtime.

## Como subir o projeto

### Pré-requisitos

- **Node.js 20+** e **npm** (para desenvolvimento local).
- **Docker** + **Docker Compose** (opcional, para build de produção).

### Passo a passo — desenvolvimento local (Vite)

```bash
# 1. Clonar o repositório
git clone <url-do-repositorio>
cd contato-seguro-test

# 2. Instalar dependências
npm install

# 3. Subir o servidor de desenvolvimento
npm run dev
```

Abra **http://localhost:5173** (ou a URL que o terminal indicar). O Vite acompanha as alterações no `src/` com *hot reload*.

### Passo a passo — Docker (build estático + Nginx)

Para ver o app como sai do build de produção, servido por Nginx dentro de um container (alinhado ao requisito de Docker do desafio):

```bash
docker compose up --build
```

Abra **http://localhost:8080** (porta mapeada no `docker-compose.yml`). A cada mudança no código rode de novo com `--build` para atualizar a imagem.

### Build e pré-visualização

```bash
npm run build  
npm run preview  
npm run typecheck
```

## Como rodar os testes (Vitest e Cypress)

Na primeira vez, o `npm install` baixa também o **binário do Cypress** (~70 MB). Leva 1–2 minutos e só acontece uma vez.

### Vitest (unitários)

Rodam em Node/JSDOM, sem navegador. Cobrem helpers puros e regras dos services (incluindo o bloqueio de exclusão de autor com livros). Specs ficam ao lado do código em `src/**/*.test.ts`.

```bash
npm run test:run  # roda uma vez e sai (ideal para CI ou checagem rápida)
npm test          # modo watch (reexecuta ao salvar)
```

Saída esperada quando tudo passa:

```
 Test Files  6 passed (6)
      Tests  15 passed (15)
```

### Cypress (E2E)

Rodam no navegador de verdade contra a aplicação servida pelo Vite. Specs em [`scripts/cypress/e2e/`](./scripts/cypress/e2e/): smoke, fluxo de autores e fluxo de livros.

```bash
# Opção 1 — tudo automático (recomendado): sobe Vite, roda headless, encerra
npm run test:e2e

# Opção 2 — UI interativa (recomendado para debug): precisa do `npm run dev` em outro terminal
npm run cypress:open

# Opção 3 — headless, assumindo app já no ar em http://localhost:5173
npm run cypress:run
```

Quando algum spec falha, o Cypress grava vídeo e screenshot em `scripts/cypress/videos/` e `scripts/cypress/screenshots/` (ambos no `.gitignore`). Detalhes adicionais e dicas de troubleshooting (ex.: `ELECTRON_RUN_AS_NODE` no terminal integrado) em [`scripts/README.md`](./scripts/README.md).

## Diferenciais adotados

Dos diferenciais listados no enunciado, o projeto implementa:

- **TypeScript** — base do projeto. Seguindo o artigo que inspirou a skill, os tipos são a **primeira camada** (`src/types/*.ts`) e guiam services, helpers e UI.
- **Vitest** — testes unitários de helpers e serviços (`src/**/*.test.ts`).
- **Cypress** — testes end-to-end cobrindo os fluxos principais de CRUD de autor e livro.
- **Arquitetura em camadas** — `types / services / helpers / components / pages`.

## Recursos extras de UX

Funcionalidades **além do que o enunciado pedia**, pensadas para melhorar a experiência de quem usa o sistema:

- **Ordenação A–Z / Z–A** nas tabelas de Autores e Livros.
- **Dark / Light mode** — alternância de tema usando o sistema de `ConfigProvider` do Ant Design, sem CSS customizado espalhado.
- **Capa do livro** — campo opcional para cadastrar uma imagem de capa (armazenada como *data URL* junto do registro no IndexedDB).
- **Painel do catálogo na home** — pequena visão geral do catálogo (ex.: contagem de livros, autores e autores sem obra vinculada) para o usuário **saber de relance** o estado do cadastro antes de navegar nas telas de CRUD. O enunciado não pedia dashboard; foi uma decisão consciente de produto.

## Regra de negócio

Não é possível **excluir um autor** enquanto existir **livro** com `author_id` apontando para ele; a interface exibe mensagem de erro explicando o motivo.
