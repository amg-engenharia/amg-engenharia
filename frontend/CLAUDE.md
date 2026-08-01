@AGENTS.md

# Painel de Controle

O Painel de Controle (`/painel`) lista todas as páginas do site e é alimentado inteiramente por `app/painel/pages-data.ts` (array `sitePages`). Ele não é gerado automaticamente a partir das rotas em `app/`.

Sempre que uma página for criada, removida ou tiver a rota alterada em `app/` (institucional ou landing page), atualize `app/painel/pages-data.ts` na mesma tarefa: adicione/remova a entrada correspondente com `title`, `route`, `description` e `category` (`"institucional"` ou `"landing"`). Sem isso, a página fica invisível no painel mesmo estando publicada no site.
