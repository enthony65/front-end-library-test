# Plano de execução

Plano de trabalho para o desafio **Contato Seguro 2026**. A ordem segue o princípio *types-first* descrito na skill `falcoski-types-first` (em `.agents/skills/`): tipos definem o modelo, services encapsulam persistência e regras, helpers são puros, componentes reagem, páginas orquestram.

Cada fase tem **entregáveis** (o que deve existir ao final) e **critério de aceitação** (como validar que está pronto para seguir adiante).

---

## Fase 0 — Bootstrap e ferramentas

Preparar o repositório antes de escrever qualquer linha de domínio.

**Entregáveis**

- Stack instalada: React, Ant Design, Dayjs, localForage, React Router.
- Vite, TypeScript em modo estrito, ESLint.
- Docker (build multi-stage + Nginx) e `docker-compose.yml`.
- Scripts npm para dev, build, typecheck, lint, testes unitários e E2E.

**Critério de aceitação**: `npm run dev` sobe a aplicação em branco; `npm run build` gera o `dist/` sem erros de tipo.

---

## Fase 1 — Tipos do domínio

Os tipos são a primeira fonte de verdade. Todo o resto depende deles.

**Entregáveis**

- `Author` com `id`, `name`, `email?`.
- `Book` com `id`, `name`, `author_id`, `pages?` e capa opcional.
- Tipo auxiliar para resultado de exclusão que pode falhar por regra de negócio (`{ ok: true }` ou `{ ok: false, reason }`).

**Critério de aceitação**: `tsc --noEmit` limpo.

---

## Fase 2 — Camada de persistência

Isolar o acesso ao IndexedDB atrás de um módulo único, para que serviços não dependam diretamente de `localforage`.

**Entregáveis**

- Módulo de storage com instância nomeada de `localforage` e chaves versionadas para autores e livros.
- Funções de leitura e escrita tipadas.

**Critério de aceitação**: nenhum arquivo fora da camada de storage importa `localforage` diretamente.

---

## Fase 3 — Services de domínio

Encapsulam **persistência + regra de negócio**. Sem React, sem Ant Design, sem JSX.

**Entregáveis**

- Service de autores com operações de listar, obter, criar e excluir.
- Service de livros com as mesmas operações, validando `author_id` contra a lista de autores existentes.
- Regra crítica: bloquear a exclusão de um autor que ainda possui livros vinculados.

**Critério de aceitação**: services podem ser invocados sem importar nada de `react`.

---

## Fase 4 — Helpers puros

Funções sem efeito colateral, reusadas por componentes e páginas.

**Entregáveis**

- Helpers de autores e livros (resolução de nome do autor a partir da lista, verificação de vínculo autor–livro).
- Helper de ordenação A–Z / Z–A genérico por campo.
- Helper para distinguir erro de validação do Ant Design de erro real de negócio.
- Helpers de derivações para o painel da home.

**Critério de aceitação**: helpers são funções puras, fáceis de testar sem mocks.

---

## Fase 5 — Componentes compartilhados

Blocos reutilizados pelas duas áreas de CRUD e pela home.

**Entregáveis**

- Cabeçalho da aplicação com navegação, responsivo (drawer no mobile) e toggle de **Dark / Light mode**.
- Header padrão das páginas de lista (título + ação primária).
- Célula de tabela com ações **Ver** e **Excluir** (com confirmação).
- Controle de ordenação A–Z / Z–A aplicado só na apresentação, sem alterar a persistência.
- Painel de resumo para a home (cartões com números do catálogo).

**Critério de aceitação**: cada componente recebe dados por `props` e não acessa o storage diretamente.

---

## Fase 6 — CRUD de Autores

Primeira entidade completa fim a fim.

**Entregáveis**

- Tabela de autores com colunas de nome, e-mail e ações.
- Modal de criação com validação de formulário.
- Modal de visualização de um autor específico.
- Página orquestrando carregamento, ordenação e confirmação de exclusão, mostrando mensagem clara quando a regra de negócio bloquear a remoção.

**Critério de aceitação**: criar, visualizar, listar e excluir funcionam; autor com livros vinculados exibe bloqueio.

---

## Fase 7 — CRUD de Livros

Segunda entidade, com capa opcional.

**Entregáveis**

- Campo de upload de capa que converte a imagem em *data URL*, com validação de tipo e tamanho.
- Tabela de livros mostrando nome, autor resolvido, páginas e miniatura da capa.
- Modais de criação e detalhe com seleção do autor a partir da lista persistida.
- Página orquestrando a lista, a ordenação e as confirmações.

**Critério de aceitação**: criar livro com e sem capa, listar com nome do autor correto, excluir com confirmação.

---

## Fase 8 — Home com painel do catálogo

Decisão de produto: o enunciado não pede dashboard, mas o usuário ganha muito com um panorama rápido antes de navegar para os CRUDs.

**Entregáveis**

- Saudação com data formatada em português.
- Resumo do catálogo: total de autores, total de livros e autores sem obra vinculada.
- Atalhos de navegação para as telas de CRUD.

**Critério de aceitação**: ao cadastrar ou excluir dados nos CRUDs, os números na home refletem o estado atual ao voltar para a rota inicial.

---

## Fase 9 — Shell da aplicação e roteamento

Amarra tudo em uma SPA navegável.

**Entregáveis**

- Provider do Ant Design com locale `pt-br` e alternância de tema claro/escuro.
- Layout base com o cabeçalho compartilhado e área de conteúdo roteada.
- Rotas para home, autores e livros.

**Critério de aceitação**: navegação entre rotas funciona; o toggle de tema afeta toda a UI sem recarregar e a preferência persiste entre reloads.

---

## Fase 10 — Testes unitários (Vitest)

Testar o que carrega peso: helpers puros e regras dos services.

**Entregáveis**

- Suite de testes de helpers.
- Suite de testes dos services com mock da camada de storage, cobrindo casos felizes e regras de negócio (incluindo o bloqueio de exclusão do autor).

**Critério de aceitação**: `npm run test:run` verde; a cobertura foca em regras de negócio e helpers, não em UI.

---

## Fase 11 — Testes E2E (Cypress)

Garantir os fluxos principais ponta a ponta num navegador real.

**Entregáveis**

- Configuração do Cypress apontando para a pasta de specs em `scripts/cypress/`.
- Spec de smoke (home carrega e navega).
- Spec de autores cobrindo criação, visualização, tentativa de exclusão bloqueada e exclusão bem-sucedida.
- Spec de livros cobrindo criação e exclusão.
- Script único que sobe o Vite, roda os testes e encerra.

**Critério de aceitação**: `npm run test:e2e` roda do zero sem intervenção manual e fecha com exit code 0.

---

## Fase 12 — Build, Docker e documentação

Fechar o ciclo deixando o projeto pronto para avaliação.

**Entregáveis**

- Build gerando artefato estático servido via Nginx no Docker.
- README explicando como o projeto foi feito, como subir, como rodar testes, diferenciais adotados e recursos extras de UX.
- `.gitignore` cobrindo `node_modules/`, `dist/` e artefatos do Cypress.

**Critério de aceitação**: um avaliador com Node 20+ e Docker consegue rodar o projeto seguindo apenas o `README.md`.

---

## Premissas e limites

- **Não** introduzir Zustand, TanStack Query, Turborepo ou Storybook: o estado é local e a fonte de verdade é o IndexedDB; adicionar essas libs aumentaria complexidade sem ganho proporcional neste escopo.
- **Não** usar meta-frameworks, Tailwind ou SASS (restrição do enunciado).
- React 19 disponível, mas o código usa apenas APIs estáveis do React 18.

## Referência conceitual

Artigo que fundamenta o *types-first* adotado aqui: [Arquiteturas de software: evolução e boas práticas](https://leonardo-falcoski-blog.vercel.app/blog/3-arquiteturas-de-software-evolucao-e-boas-praticas).
