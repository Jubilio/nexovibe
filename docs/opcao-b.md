# Página inicial imersiva

Objectivo — integrar a opção B do Spike em PT e EN e manter os percursos de contacto, os dois temas e a monitoria por cidade. Sem mudanças no deploy de Dezembro.

1. Revisão concluída. O mapa de campo tem controlos próprios e fica numa secção após os indicadores.
2. Implementar globo com rato, toque, teclado, pausa persistente e movimento reduzido. Manter o catálogo de traduções como fonte.
3. Verificar geração, lint, testes, build, Chromium móvel e desktop, CI na main e estado do agendamento.
Implementação concluída. O globo usa Canvas 2D com projecção esférica e interrompe o ciclo fora da área visível. O título anterior acompanha o mapa. Testes locais em curso.
Validação local concluída. npm run locales, lint, test (23), build (44 páginas) e test:responsive (12) passaram. Verificação de arrasto no Chromium a 320, 390, 940 e 1366 px. Auditoria com dois avisos moderados. Publicação na main com [skip netlify] para preservar o calendário.
