# Spec — Livraria Contato Seguro

## Objetivo

Implementar um CRUD de livros e autores com persistência local no navegador.

## Entidades

### Autor
- `id` (obrigatório)
- `name` (obrigatório)
- `email` (opcional)

### Livro
- `id` (obrigatório)
- `name` (obrigatório)
- `author_id` (obrigatório)
- `pages` (opcional)

## Funcionalidades obrigatórias

### Livros
- Criar livro (modal)
- Listar livros (tabela)
- Visualizar livro (modal)
- Excluir livro (alerta/confirmação)

### Autores
- Criar autor (modal)
- Listar autores (tabela)
- Visualizar autor (modal)
- Excluir autor (alerta/confirmação)

## Regras de negócio

- Não permitir excluir autor que possui livros vinculados.
- Manter relacionamento consistente entre livro e autor via `author_id`.

## Requisitos técnicos

- Vite
- Ant Design (UI e formulários)
- Dayjs (datas)
- Docker
- IndexedDB com `localforage`
- Sem meta-framework (Next.js/Remix/TanStack Start)
- Sem Tailwind/SASS

## Diferenciais (opcionais)

- TypeScript
- Vitest
- Arquitetura em camadas (`types`, `services`, `helpers`, `components`, `pages`)
- Componentes/funções reutilizáveis
