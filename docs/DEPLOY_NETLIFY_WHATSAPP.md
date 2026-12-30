# Guia rápido: Netlify + Estoque (Supabase) + Bot do WhatsApp

Tudo já está preparado no código para rodar **sem domínio próprio**, usando o endereço grátis `https://SEU-SITE.netlify.app`.

## 1. Subir no Netlify
1. Suba esta pasta (`tetecakes`) para o GitHub (ou arraste no Netlify).
2. No Netlify, o arquivo `netlify.toml` já configura tudo automaticamente:
   - `base`: `frontend`
   - `command`: `npm run build`
   - `publish`: `dist`
   - `functions`: `../netlify/functions`
   - Rotas limpas (`/doces`, `/doce`, `/admin`, etc.)

## 2. Ativar o estoque e datas compartilhados (Supabase grátis)
1. Crie um projeto gratuito em [supabase.com](https://supabase.com).
2. Abra **SQL Editor** e rode o conteúdo de [`docs/supabase-schema.sql`](./supabase-schema.sql).
3. No Netlify, vá em **Site configuration → Environment variables** e adicione:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_KEY`
   - `ADMIN_TOKEN` (uma senha só sua para salvar alterações em `/admin`)
4. Faça um novo deploy. A partir daí, tudo que você salvar em `/admin` (preço, estoque, pronta entrega e datas disponíveis) aparece para todos os clientes e para o bot.

> Enquanto o Supabase não estiver configurado, o site continua funcionando normalmente no **modo local** (usando `localStorage` e os dados padrão).

## 3. Ativar o bot do WhatsApp (Meta Cloud API)
1. Crie um app no **Meta for Developers** com o produto **WhatsApp** (use um número dedicado para o negócio).
2. No Netlify, adicione as variáveis de ambiente (veja `.env.example`):
   - `WHATSAPP_VERIFY_TOKEN`
   - `WHATSAPP_ACCESS_TOKEN`
   - `WHATSAPP_PHONE_NUMBER_ID`
3. No painel da Meta, configure o webhook apontando para:
   ```
   https://SEU-SITE.netlify.app/.netlify/functions/whatsapp-webhook
   ```
   e assine o evento `messages`.

Pronto! Quando um cliente mandar mensagem perguntando por **pronta entrega**, **estoque**, **datas** ou **cardápio**, a função consulta o Supabase e responde automaticamente.
