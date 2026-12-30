import { defineConfig } from 'vite'

export default defineConfig({
  appType: 'mpa',
  publicDir: 'public',
  server: {
    port: 5173,
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        cardapio: 'cardapio.html',
        'brownie-classico': 'brownie-classico.html',
        'brownie-festa': 'brownie-festa.html',
        'brownie-amor': 'brownie-amor.html',
        'brownie-degustacao': 'brownie-degustacao.html',
        doce: 'doce.html',
        admin: 'admin.html',
        sobre: 'sobre.html',
        'como-encomendar': 'como-encomendar.html',
        faq: 'faq.html',
        contato: 'contato.html',
        '404': '404.html',
      },
    },
  },
})
