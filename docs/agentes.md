# Configuração dos agentes do NexoVibe

## Objectivo e âmbito

Aplicar o [material 0388 do ibe.IA](https://ibe.ia.br/materiais/0388) ao desenvolvimento do NexoVibe. O ficheiro global e os sete guias ficam no directório de configuração do Codex. O [AGENTS.md do projecto](../AGENTS.md) documenta as convenções do repositório e funciona também quando os guias pessoais estão ausentes.

## Plano e validação

- [x] Rever as instruções e verificar se já existiam regras locais. Instalar os oito ficheiros sem substituir configurações. Conferir o conteúdo por SHA-256.
- [x] Conferir os scripts do [README](../README.md) e o [workflow de qualidade](../.github/workflows/quality.yml). Documentar a selecção dos guias e os fluxos PT e EN.
- [x] Em 23 de Dezembro de 2026, passaram os 23 testes de `npm test` e os 11 testes de `npm run test:responsive` no build local de `fc242f5`, em `http://127.0.0.1:3107`. O workflow de produção permaneceu intacto.

## Exemplo de utilização

Ao corrigir o envio de uma proposta, consultar os guias de desenvolvimento e Playwright. Se a mensagem apresentada mudar, consultar também o guia de texto de interface. Verificar os campos e as traduções nas duas línguas. Simular erro e confirmação de envio e verificar o redireccionamento. Não enviar uma proposta real durante os testes.
