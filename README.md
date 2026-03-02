# Conexões de Saberes

Site institucional do projeto **Conexões de Saberes (UFAL / PROEXC)**.

## Stack atual

- HTML
- CSS
- JavaScript

> O projeto atual é estático e já está pronto para publicação no GitHub Pages.

## Funcionalidades

- apresentação institucional;
- seção de diferenciais;
- depoimentos;
- dashboard de aprovados ENEM 2025 (turmas A, B, C e visão geral);
- calendário interativo ENEM 2026;
- seção de contato e redes sociais.

## Estrutura

- `index.html` — página principal;
- `_sdk/data_sdk.js` — mock de dados em `localStorage`;
- `_sdk/element_sdk.js` — mock de configuração de elemento;
- `.github/workflows/deploy-pages.yml` — deploy automático no GitHub Pages;
- `.nojekyll` — evita processamento Jekyll no Pages.

## Rodando localmente

```bash
python -m http.server 8000
```

Abra: http://localhost:8000/index.html

## Publicação no GitHub Pages

1. Suba o projeto para um repositório no GitHub (branch `main`).
2. Vá em **Settings > Pages**.
3. Em **Build and deployment**, selecione **Source: GitHub Actions**.
4. Faça push na `main`.
5. O workflow `deploy-pages.yml` fará o deploy automaticamente.

## Links configurados

- Edital: https://copeve.ufal.br/index.php?opcao=concurso&idConcurso=610
- Instagram: https://www.instagram.com/conexoesdesaberes/
- E-mail: saberesufal@gmail.com

## React (opcional)

Se quiser evoluir para React sem perder o layout:

1. Criar app React com Vite:

```bash
npm create vite@latest conexoes-react -- --template react
cd conexoes-react
npm install
```

2. Migrar o conteúdo de `index.html` para componentes (`Hero`, `Dashboard`, `Contato`, etc.).
3. Publicar no GitHub Pages com `gh-pages` ou workflow de build React.

## Observações

- O ano no rodapé é automático.
- O dashboard mostra quantidades, gráficos e ranking (sem listar nomes).
