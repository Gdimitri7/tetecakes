# Tete Cake's — Site estático multi-página

Site estático da Tete Cake's (brownies artesanais) construído com **Vite**, HTML, CSS e TypeScript. As páginas são geradas a partir de partials em `frontend/src/pages/` e de metadados em `frontend/scripts/site.config.mjs`.

## Estrutura

```
tetecakes/
├── docs/
│   └── BRANDKIT.md         # Identidade visual, paleta, tipografia e tom de voz
├── frontend/
│   ├── src/
│   │   ├── pages/          # Partials de conteúdo de cada página
│   │   ├── styles/main.css # Tokens, componentes e layout
│   │   ├── scripts/main.ts # Menu mobile, scroll, lightbox
│   │   └── templates/
│   │       └── base.html   # Template base (cabeçalho, rodapé, SEO)
│   ├── scripts/
│   │   ├── build-pages.mjs # Gera os HTML finais
│   │   └── site.config.mjs # Dados do site e metadados das páginas
│   ├── public/
│   │   ├── imagens/        # Fotos dos brownies
│   │   ├── brand/          # SVGs da marca (favicon, selo, divisor, padrão)
│   │   ├── sitemap.xml     # Gerado automaticamente
│   │   └── robots.txt      # Gerado automaticamente
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── imagens/                # Fotos originais (backup)
```

## Como rodar

```bash
cd frontend
npm install
npm run dev
```

O site roda em `http://localhost:5173`.

## Build para produção

```bash
cd frontend
npm run build
```

A pasta `frontend/dist` conterá o site pronto para publicação.

## Como editar o conteúdo

1. Altere os partials em `frontend/src/pages/`.
2. Metadados (título, descrição, JSON-LD, OG) ficam em `frontend/scripts/site.config.mjs`.
3. O estilo fica em `frontend/src/styles/main.css`.
4. Rode `node scripts/build-pages.mjs` para regenerar os HTMLs, ou use `npm run build` no final.

## Como trocar o número do WhatsApp

Edite o campo `whatsapp` em `frontend/scripts/site.config.mjs` e rode `npm run build` novamente.

## Como adicionar uma nova página

1. Crie o partial em `frontend/src/pages/nova-pagina.html`.
2. Adicione a página em `frontend/scripts/site.config.mjs` (array `PAGES`).
3. Inclua o arquivo no `input` de `frontend/vite.config.ts`.
4. Regenere com `node scripts/build-pages.mjs`.

## Como publicar

Após `npm run build`, envie o conteúdo da pasta `dist/` para o servidor ou serviço de hospedagem estática (Netlify, Vercel, Cloudflare Pages, etc.).
