# Scripts

Pasta **organizacional** para ferramentas que não entram no bundle do Vite (shell, Node auxiliar, etc.).

## Cypress (E2E)

Os testes end-to-end ficam em **`scripts/cypress/`**:

- `e2e/*.cy.ts` — specs (cenários no navegador).
- `fixtures/*.json` — massa de dados reutilizável para os specs.
- `support/e2e.ts` — suporte global (hooks, imports).
- `support/commands.ts` — comandos customizados (`cy.*`).
- `tsconfig.json` — TypeScript só para essa pasta (o `tsconfig.json` da raiz continua só para `src/`).

A config principal do Cypress está na **raiz do repo**: `cypress.config.ts` (é onde o CLI procura por padrão), apontando `specPattern` e `supportFile` para `scripts/cypress/`.

### Comandos (na raiz do projeto)

| Comando | O que faz |
|--------|-----------|
| `npm run cypress:open` | Abre a UI do Cypress. **Precisa** do `npm run dev` em outro terminal. |
| `npm run cypress:run` | Roda os specs em headless. **Precisa** do app em `http://localhost:5173`. |
| `npm run test:e2e` | Sobe o Vite, espera a URL responder, roda `cypress:run`, encerra. |

## Vitest e esta pasta

**Não há ligação obrigatória** entre Vitest e `scripts/`. Os testes unitários do projeto ficam em `src/**/*.test.ts` e usam o `vite.config.ts`.
