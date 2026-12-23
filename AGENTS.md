# NexoVibe

Leia o [README](README.md), os scripts de [package.json](package.json) e as instruções aplicáveis à pasta alterada. Consulte [docs/agentes.md](docs/agentes.md) para o exemplo do formulário.

## Guias do Codex

Quando instalados, os guias ficam em `$CODEX_HOME/guias` ou, por omissão, em `~/.codex/guias`. Consulte apenas os que correspondem à actividade actual.

| Actividade | Guia |
| --- | --- |
| Alterar componentes, dados ou API | `desenvolvimento.md` |
| Planear mudanças em várias etapas | `planos.md` |
| Rever rótulos, erros e chamadas à acção | `interface-copy.md` |
| Isolar mudanças concorrentes | `worktrees.md` |
| Preparar um commit | `git-shared-tree.md` |
| Validar percursos no navegador | `playwright.md` |
| Gerir processos locais | `servers.md` |

## Convenções do site

- Escreva em português de Moçambique. Altere os originais em `src/app/(pt)`, `src/components` e `src/lib`. Actualize `locales/en.json` e, quando aplicável, o modelo inglês em `locales/`. Não edite `src/app/en` nem `src/generated/en` directamente.
- Preserve URLs, âncoras, identificadores de pacotes e a rota `/api/contact`. Mantenha a validação e os preços no servidor. Simule o transporte de e-mail nos testes e respeite o consentimento de medição.
- Verifique a navegação por teclado, o menu móvel, os temas e o movimento reduzido em PT e EN. Identifique dados simulados. Só adicione testemunhos autorizados em `src/lib/proof.ts`.

## Verificação e entrega

- Use Node 22 para reproduzir o CI. Com dependências instaladas, execute `npm run locales` e confira se o gerador preservou as fontes. Execute `npm run lint`, `npm test` e `npm run build` antes de integrar alterações de código.
- Execute `npm run test:responsive` com Chromium do Playwright instalado e a porta 3107 livre. Para validação local, deixe `NEXOVIBE_PRODUCTION_TEST` por definir. O teste inicia e encerra o servidor local.
- Verifique o diff e o índice antes do commit. Preserve o trabalho alheio. O push para `main` pode publicar na Netlify. Obtenha autorização explícita para push, deploy ou alterações ao agendamento.
