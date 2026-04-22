---
name: falcoski-types-first
description: >-
  Applies layered front-end architecture (domain awareness, separation of types,
  services, helpers, components, pages) aligned with Leonardo Falcoski’s article
  on software architecture evolution and types-first front-end. Adapted for the
  Contato Seguro challenge: Vite, React, Ant Design, Dayjs, IndexedDB via
  localForage, no meta-frameworks. Use when implementing or refactoring
  contato-seguro-test (authors, books, CRUD, persistence, UI).
---

# Arquitetura

Referência conceitual: [Arquiteturas de software: evolução e boas práticas](https://leonardo-falcoski-blog.vercel.app/blog/3-arquiteturas-de-software-evolucao-e-boas-praticas) (Leonardo Falcoski).

## Princípios (do artigo, adaptados)

- Arquitetura **não é receita fixa**: escolher camadas que façam sentido para o **tamanho do desafio** e evoluir se a complexidade crescer.
- **Domínio**: neste teste há dois domínios de negócio claros — **Autor** e **Livro** (com relação `livro.author_id → autor.id`).
- **Regra de ouro**: separar responsabilidades — UI reage; **serviços** orquestram persistência e regras; **helpers** são puros; **tipos** documentam o modelo.
- **Sem copiar cegamente**: não introduzir Repository hexagonal, Turborepo, TanStack Query etc. só porque o artigo menciona — só se o teste exigir ou o código pedir.

## Mapeamento: back-end do artigo → este projeto

| Ideia do artigo | Neste projeto (sem API REST) |
|-----------------|------------------------------|
| Model / dados   | Objetos plain armazenados no **IndexedDB** via **localForage** |
| Repository / DAO | Opcional: se as queries ficarem pesadas, extrair; senão, **service** + funções privadas no mesmo módulo |
| Service         | **CRUD assíncrono** + regras (ex.: não excluir autor com livros) |
| Controller / rota | **Páginas** + rotas (React Router ou abas) — só orquestram UI |
| View            | **Componentes** Ant Design + **Pages** |

## Estrutura de pastas recomendada (types-first, TypeScript)

Alinhar ao artigo: **interfaces e tipos** em `.ts`; UI em `.tsx`; serviços/helpers sem JSX em `.ts`.

```text
src/
  types/
    author.types.ts
    book.types.ts
    delete-result.types.ts
  services/
    authors.service.ts   # sem import de React
    books.service.ts
    storage.ts
  helpers/
    authors.helpers.ts
    books.helpers.ts
    list-sort.helpers.ts
    ...
  components/
    authors/
    books/
    shared/
  pages/
    AuthorsPage.tsx
    BooksPage.tsx
    HomePage.tsx
```

- **types/** — formatos de entidade e, se útil, payloads de persistência (não precisa espelhar “contracts” HTTP; não há API).
- **services/** — leitura/gravação no `localForage`, geração de `id`, validações de negócio. **Proibido:** `react`, hooks, Ant Design.
- **helpers/** — funções puras: formatar, resolver nome do autor a partir da lista, montar colunas derivadas, etc. **Proibido:** `react` salvo exceção raríssima (artigo: quase nunca).
- **components/** — formulários, modais, tabelas; **Ant Design** e React aqui.
- **pages/** — compõe componentes; estado de lista/recarregar após mutação.

## Ordem de trabalho (fluxo do artigo, simplificado)

1. **Tipos (`types/*.ts`)** — campos do enunciado: livro (`id`, `name`, `author_id`, `pages?`, `coverDataUrl?`); autor (`id`, `name`, `email?`).
2. **Service** — `list`, `getById`, `create`, `delete` (e `update` se necessário) por entidade, persistindo arrays ou mapas no `localForage`.
3. **Helpers** — ex.: `findAuthorName(authors, authorId)`, validações reutilizáveis.
4. **Components** — modal criar/detalhe, ações da tabela.
5. **Pages** — conecta serviços aos componentes, `message`/`Modal.confirm` no fluxo adequado.

## Regras de implementação para o agente

- **Dayjs**: configurar locale `pt-br` se usar componentes de data do Ant Design; usar em helpers quando houver lógica de data.
- **Relação autor–livro**: ao deletar autor, **bloquear** se existir livro com `author_id` correspondente (comportamento claro para o usuário), salvo decisão documentada em contrário.
- **IDs**: gerar com um helper simples (ex.: `Date.now()` + `Math.random()` em base36) em `src/helpers/id.helpers.ts`. Evitar acoplar as entidades a APIs que exigem contexto seguro.
- **Componentes**: tabela para listar; **modal** para criar e ver detalhe; **confirmação** para excluir — conforme `teste-frontend-contato-seguro-2026.md`.
- **Evolução de camadas** (artigo): começar com Page → Service → storage. Se um service passar de ~200 linhas ou misturar muitas queries, extrair funções de acesso a dados para um módulo estilo repository.

## O que evitar neste escopo

- Meta-frameworks (Next.js, Remix, TanStack Start), Tailwind, SASS (regras do teste).
- Lógica de persistência dentro de `useEffect` gigante na page — preferir chamar **services** nomeados.
- Duplicar regra de negócio em dois modais; centralizar no **service** ou **helper** puro.

## Benefício para avaliação

Código alinhado ao artigo mostra **domínio** (autor/livro), **separação types → service → helper → UI** e decisões proporcionais ao tamanho do MVP — coerente com a tese do texto: *básico bem feito* e arquitetura que **faz sentido no contexto**.
