# Workflow do projeto

## Branches

- `master` guarda o codigo-fonte editavel em React e Vite.
- `gh-pages` guarda somente a versao compilada publicada pelo GitHub Pages.

## Desenvolvimento local

```bash
npm ci
npm run dev
```

## Publicacao

1. Na `master`, gere a versao de producao com `npm run build`.
2. Atualize a raiz da branch `gh-pages` com o conteudo da pasta `dist/`.
3. Envie as duas branches para o GitHub.

O Vite ja esta configurado para publicar no caminho `/JordanaDePaula/`.
