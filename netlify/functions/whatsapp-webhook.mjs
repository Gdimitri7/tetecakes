// Netlify Function: /.netlify/functions/whatsapp-webhook
// Bot interativo completo da Tete Cake's (Meta WhatsApp Cloud API):
// 1. Menu inicial clicável (lista interativa) — cliente não precisa digitar
// 2. Botão nativo cta_url ("Abrir cardápio") no lugar do link solto
// 3. Quebra automática de cardápio grande por categorias (lista clicável)
// 4. Respostas para foto, áudio, vídeo, documento, localização e figurinha
// 5. Pausa automática (2h) quando cliente pede "Falar com atendente"
// 6. Deduplicação por message.id + marcação como lida ("read" / risquinhos azuis)
// 7. Aviso inteligente de Aberto / Fechado agora (usando work_schedule + BOT_TIMEZONE)
// 8. FAQ automático (entrega/retirada, pagamento, conservação e alergênicos)
// 9. Validação de assinatura HMAC X-Hub-Signature-256 (quando WHATSAPP_APP_SECRET estiver definida)

import crypto from 'node:crypto'

const SITE_URL = (process.env.SITE_URL || 'https://tetecakess.netlify.app').replace(/\/+$/, '')
const MENU_URL = `${SITE_URL}/cardapio`
const BOT_TIMEZONE = process.env.BOT_TIMEZONE || 'America/Sao_Paulo'
const PAUSE_HOURS = 2
const MAX_TEXT_LEN = 3500

// Cache em memória (fallback rápido entre chamadas na mesma instância serverless)
const memoryProcessedIds = new Set()
const memoryPausedUntil = new Map()

function getSupabaseConfig() {
  const rawUrl = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ''
  ).trim()
  const url = rawUrl.replace(/\/+$/, '').replace(/\/rest\/v1$/i, '')
  const key = (process.env.SUPABASE_SERVICE_KEY || '').trim()
  if (!url || !key) return null
  return { url, key }
}

async function sbFetch(config, path, options = {}) {
  try {
    const res = await fetch(`${config.url}/rest/v1/${path}`, {
      ...options,
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    })
    if (!res.ok) {
      return null
    }
    const raw = await res.text()
    return raw ? JSON.parse(raw) : true
  } catch {
    return null
  }
}

async function sbSelect(config, path) {
  const data = await sbFetch(config, path)
  return Array.isArray(data) ? data : []
}

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

// --- Segurança: validação X-Hub-Signature-256 ---
export function verifyMetaSignature(rawBody, signatureHeader, appSecret) {
  if (!appSecret) return true // Se não configurada ainda, não bloqueia
  if (!signatureHeader || !signatureHeader.startsWith('sha256=')) return false
  const expected = 'sha256=' + crypto.createHmac('sha256', appSecret).update(rawBody || '', 'utf8').digest('hex')
  const a = Buffer.from(signatureHeader)
  const b = Buffer.from(expected)
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(a, b)
}

// --- Deduplicação por message.id ---
async function isDuplicateMessage(config, messageId) {
  if (!messageId) return false
  if (memoryProcessedIds.has(messageId)) return true
  memoryProcessedIds.add(messageId)
  if (memoryProcessedIds.size > 500) {
    const first = memoryProcessedIds.values().next().value
    memoryProcessedIds.delete(first)
  }

  if (config) {
    const existing = await sbSelect(config, `processed_messages?select=id&id=eq.${encodeURIComponent(messageId)}`)
    if (existing.length > 0) return true
    await sbFetch(config, 'processed_messages', {
      method: 'POST',
      headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify({ id: messageId }),
    })
  }
  return false
}

// --- Pausa automática quando atendente assume ---
async function isBotPaused(config, phone) {
  if (!phone) return false
  const now = Date.now()
  const memUntil = memoryPausedUntil.get(phone)
  if (memUntil && memUntil > now) return true

  if (config) {
    const rows = await sbSelect(config, `bot_sessions?select=paused_until&phone=eq.${encodeURIComponent(phone)}`)
    const untilStr = rows[0]?.paused_until
    if (untilStr) {
      const untilMs = new Date(untilStr).getTime()
      if (Number.isFinite(untilMs) && untilMs > now) {
        memoryPausedUntil.set(phone, untilMs)
        return true
      }
    }
  }
  return false
}

async function setBotPaused(config, phone, hours = PAUSE_HOURS) {
  if (!phone) return
  const untilMs = Date.now() + hours * 60 * 60 * 1000
  const untilIso = new Date(untilMs).toISOString()
  memoryPausedUntil.set(phone, untilMs)
  if (config) {
    await sbFetch(config, 'bot_sessions?on_conflict=phone', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ phone, paused_until: untilIso, updated_at: new Date().toISOString() }),
    })
  }
}

async function clearBotPause(config, phone) {
  if (!phone) return
  memoryPausedUntil.delete(phone)
  if (config) {
    await sbFetch(config, 'bot_sessions?on_conflict=phone', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ phone, paused_until: null, updated_at: new Date().toISOString() }),
    })
  }
}

// --- Status aberto / fechado agora com base em work_schedule ---
function toMinutes(hhmm) {
  const [h, m] = String(hhmm || '00:00').split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

export function getOpenStatus(schedule, nowDate = new Date(), timeZone = BOT_TIMEZONE) {
  if (!Array.isArray(schedule) || schedule.length === 0) return null
  const openDays = schedule.filter((d) => d.open)
  if (openDays.length === 0) {
    return { open: false, text: 'No momento estamos fechados.' }
  }

  let weekday = 0
  let minsNow = 0
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(nowDate)
    const wdMap = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 }
    const wdStr = parts.find((p) => p.type === 'weekday')?.value || 'Mon'
    const hr = parseInt(parts.find((p) => p.type === 'hour')?.value || '0', 10) % 24
    const mn = parseInt(parts.find((p) => p.type === 'minute')?.value || '0', 10)
    weekday = wdMap[wdStr] ?? 0
    minsNow = hr * 60 + mn
  } catch {
    const d = nowDate.getDay()
    weekday = d === 0 ? 6 : d - 1
    minsNow = nowDate.getHours() * 60 + nowDate.getMinutes()
  }

  const byIndex = new Map(schedule.map((d) => [Number(d.day_index), d]))
  const today = byIndex.get(weekday)
  if (today && today.open) {
    const start = toMinutes(today.start_time)
    const end = toMinutes(today.end_time)
    if (minsNow >= start && minsNow < end) {
      return { open: true, text: `Estamos *abertos agora* (até às ${today.end_time})!` }
    }
    if (minsNow < start) {
      return { open: false, text: `Estamos *fechados agora*, mas abrimos *hoje às ${today.start_time}*. Pode deixar sua encomenda!` }
    }
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextIdx = (weekday + offset) % 7
    const nextDay = byIndex.get(nextIdx)
    if (nextDay && nextDay.open) {
      const when = offset === 1 ? 'amanhã' : nextDay.day
      return {
        open: false,
        text: `Estamos *fechados agora* (voltamos *${when} às ${nextDay.start_time}*), mas pode deixar sua encomenda aqui!`,
      }
    }
  }

  return { open: false, text: 'No momento estamos fechados.' }
}

function formatScheduleLines(schedule) {
  const openDays = (schedule || []).filter((d) => d.open)
  if (openDays.length === 0) return 'Consulte nosso horário com a nossa equipe.'
  const allSame = openDays.every((d) => d.start_time === openDays[0].start_time && d.end_time === openDays[0].end_time)
  if (allSame) {
    return `${openDays.map((d) => d.short).join(', ')}: ${openDays[0].start_time} às ${openDays[0].end_time}`
  }
  return openDays.map((d) => `• ${d.day}: ${d.start_time} às ${d.end_time}`).join('\n')
}

function formatItemLine(d) {
  const price = d.price ? ` — ${d.price}` : ''
  const tags = []
  if (d.pronta_entrega) {
    tags.push(typeof d.stock === 'number' ? `Pronta entrega (${d.stock} disp.)` : 'Pronta entrega')
  } else {
    tags.push(
      typeof d.min_notice_days === 'number' && d.min_notice_days > 0
        ? `Sob encomenda (mín. ${d.min_notice_days} dia${d.min_notice_days === 1 ? '' : 's'})`
        : 'Sob encomenda'
    )
  }
  return `• *${d.name}*${price}\n  _${tags.join(' · ')}_`
}

function isOrderFromSite(userText) {
  const q = normalize(userText)
  return (
    q.includes('gostaria de fazer o seguinte pedido') ||
    q.includes('gostaria de fazer um pedido') ||
    (q.includes('recebimento:') && q.includes('subtotal:')) ||
    (q.includes('tipo:') && q.includes('nome:') && userText.includes('•'))
  )
}

function textPayload(body) {
  return { type: 'text', text: { body } }
}

function buildOpenMenuCtaPayload(bodyText = 'Para uma visualização melhor com fotos e carrinho:') {
  return {
    type: 'interactive',
    interactive: {
      type: 'cta_url',
      body: { text: bodyText },
      footer: { text: "Tete Cake's" },
      action: {
        name: 'cta_url',
        parameters: {
          display_text: 'Abrir cardápio',
          url: MENU_URL,
        },
      },
    },
  }
}

function buildMainMenuMessage(visibleCats = [], openStatus = null) {
  const catNames = visibleCats.length > 0
    ? ` (${visibleCats.map((c) => c.name).join(', ')})`
    : ''
  const statusLine = openStatus?.text ? `\n\n${openStatus.text}` : ''

  return {
    type: 'interactive',
    interactive: {
      type: 'list',
      header: { type: 'text', text: "Tete Cake's" },
      body: {
        text: `Olá! Bem-vindo(a) à *Tete Cake's*!${statusLine}\n\nEscolha uma opção abaixo sem precisar digitar:`,
      },
      footer: { text: 'Afeto e cacau em cada encomenda' },
      action: {
        button: 'Ver opções',
        sections: [
          {
            title: 'Atendimento',
            rows: [
              {
                id: 'menu_cardapio',
                title: 'Ver cardápio',
                description: `Cardápio completo aqui no WhatsApp${catNames}`.slice(0, 72),
              },
              {
                id: 'menu_pronta',
                title: 'Pronta entrega',
                description: 'Itens disponíveis em estoque agora',
              },
              {
                id: 'menu_horarios',
                title: 'Horários e prazos',
                description: 'Horário de atendimento e antecedência mínima',
              },
              {
                id: 'menu_faq',
                title: 'Dúvidas frequentes',
                description: 'Entrega, retirada, pagamento e conservação',
              },
              {
                id: 'menu_atendente',
                title: 'Falar com atendente',
                description: 'Conversar diretamente com a nossa equipe',
              },
            ],
          },
        ],
      },
    },
  }
}

function buildCategoryListMessage(visibleCats, items) {
  return {
    type: 'interactive',
    interactive: {
      type: 'list',
      header: { type: 'text', text: "Cardápio Tete Cake's" },
      body: { text: 'Nosso cardápio tem bastante coisa boa! Escolha uma categoria abaixo para ver os itens:' },
      action: {
        button: 'Ver categorias',
        sections: [
          {
            title: 'Categorias',
            rows: visibleCats.slice(0, 10).map((c) => {
              const count = items.filter((d) => d.category_id === c.id).length
              return {
                id: `cat_${c.id}`,
                title: String(c.name).slice(0, 24),
                description: `${count} item(ns) disponível(is)`.slice(0, 72),
              }
            }),
          },
        ],
      },
    },
  }
}

function buildOrderConfirmMessage(rawOrderText) {
  const cleanSummary = String(rawOrderText || '').trim().slice(0, 780)
  return {
    type: 'interactive',
    interactive: {
      type: 'button',
      body: {
        text: `Recebemos os detalhes do seu pedido:\n\n${cleanSummary}\n\nVocê confirma esta encomenda?`,
      },
      footer: { text: 'Toque em uma opção abaixo' },
      action: {
        buttons: [
          { type: 'reply', reply: { id: 'confirm_order', title: 'Confirmar encomenda' } },
          { type: 'reply', reply: { id: 'edit_order', title: 'Alterar pedido' } },
        ],
      },
    },
  }
}

function buildQuickMenuButtons() {
  return {
    type: 'interactive',
    interactive: {
      type: 'button',
      body: { text: 'Precisa de mais alguma coisa?' },
      action: {
        buttons: [
          { type: 'reply', reply: { id: 'menu_cardapio', title: 'Ver cardápio' } },
          { type: 'reply', reply: { id: 'menu_horarios', title: 'Horários e prazos' } },
          { type: 'reply', reply: { id: 'menu_atendente', title: 'Falar com atendente' } },
        ],
      },
    },
  }
}

function buildMediaReply(messageType) {
  const labels = {
    image: 'sua foto',
    audio: 'seu áudio',
    voice: 'seu áudio',
    video: 'seu vídeo',
    document: 'seu arquivo',
    location: 'sua localização',
    sticker: 'sua figurinha',
  }
  const what = labels[messageType] || 'sua mensagem'
  return [
    textPayload(
      `Recebemos ${what}! Nossa equipe já vai olhar e responder por aqui em breve.`
    ),
  ]
}

function findMatchingItem(queryNorm, items) {
  const stopWords = new Set(['o', 'a', 'os', 'as', 'de', 'do', 'da', 'quero', 'queria', 'tem', 'voce', 'voces', 'um', 'uma', 'por', 'favor', 'para', 'com', 'no', 'na', 'qual', 'quais'])
  const words = queryNorm.split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !stopWords.has(w))
  if (words.length === 0) return null

  let best = null
  let bestScore = 0
  for (const item of items) {
    const nameNorm = normalize(item.name)
    if (queryNorm.includes(nameNorm) || nameNorm.includes(queryNorm)) {
      return item
    }
    let score = 0
    for (const w of words) {
      if (nameNorm.includes(w)) score += 1
    }
    if (score > bestScore) {
      bestScore = score
      best = item
    }
  }
  return bestScore >= 1 ? best : null
}

export async function buildReplies(userText, actionId = '', messageType = 'text', phone = '') {
  // --- Mensagens que não são texto/botão (foto, áudio, localização, etc.) ---
  if (messageType !== 'text' && messageType !== 'interactive') {
    return buildMediaReply(messageType)
  }

  const q = normalize(userText)
  const config = getSupabaseConfig()

  // --- Reativar bot manualmente se cliente pedir "menu" / "#bot" ---
  if (/^#?bot$|^#?menu$/.test(q) && phone) {
    await clearBotPause(config, phone)
  }

  // --- Botões de confirmação de pedido ---
  if (actionId === 'confirm_order') {
    return [
      textPayload(
        "Pedido confirmado! Recebemos a sua solicitação.\n\nEm breve, um dos nossos atendentes vai confirmar os detalhes com você por aqui (ou combinar outra data, se necessário).\n\nObrigado por escolher a *Tete Cake's*!"
      ),
    ]
  }

  if (actionId === 'edit_order') {
    return [
      textPayload(
        'Sem problema! Me diga aqui o que você gostaria de alterar (item, quantidade, data ou endereço) que nossa equipe ajusta com você.'
      ),
    ]
  }

  // --- Pedido vindo do carrinho do site ---
  if (!actionId && isOrderFromSite(userText)) {
    return [buildOrderConfirmMessage(userText)]
  }

  // --- Falar com atendente (pausa automática de 2h) ---
  if (actionId === 'menu_atendente' || /atendente|agente|humano|pessoa|falar com/.test(q)) {
    if (phone) await setBotPaused(config, phone, PAUSE_HOURS)
    let schedNote = ''
    if (config) {
      const schedule = await sbSelect(config, 'work_schedule?select=day_index,day,short,open,start_time,end_time&order=day_index.asc')
      if (schedule.length > 0) {
        const status = getOpenStatus(schedule)
        schedNote = `\n\n${status?.text || ''}\n_Horário: ${formatScheduleLines(schedule)}_`
      }
    }
    return [
      textPayload(
        `Perfeito! Pausei o atendimento automático para você — em breve um dos nossos atendentes vai responder por aqui.${schedNote}\n\n_(Se quiser voltar ao menu automático, digite *menu*.)_`
      ),
    ]
  }

  // --- Carrega dados do Supabase ---
  const [doces, categories, schedule] = config
    ? await Promise.all([
        sbSelect(config, 'doces?select=id,category_id,name,category,description,price,stock,min_notice_days,serves,ingredients,allergens,conservation,pronta_entrega,active&active=eq.true&order=name.asc'),
        sbSelect(config, 'categories?select=id,name,visible&visible=eq.true&order=name.asc'),
        sbSelect(config, 'work_schedule?select=day_index,day,short,open,start_time,end_time&order=day_index.asc'),
      ])
    : [[], [], []]

  const visibleCats = Array.isArray(categories) ? categories : []
  const allowedCatIds = visibleCats.length > 0 ? new Set(visibleCats.map((c) => c.id)) : null
  const items = (Array.isArray(doces) ? doces : []).filter(
    (d) => !allowedCatIds || !d.category_id || allowedCatIds.has(d.category_id)
  )
  const prontaList = items.filter((d) => d.pronta_entrega && (d.stock == null || d.stock > 0))
  const openStatus = getOpenStatus(schedule)

  // --- FAQ automático (pagamento, entrega/retirada, conservação, alergênicos) ---
  if (actionId === 'menu_faq' || /duvida|faq/.test(q)) {
    return [
      textPayload(
        [
          '*Dúvidas frequentes:*',
          '• *Pagamento:* combinado direto conosco aqui no WhatsApp.',
          '• *Entrega ou retirada:* você escolhe ao fazer o pedido (entregamos na região ou combinamos retirada).',
          '• *Conservação e alergênicos:* pergunte o nome do item que te informo na hora!',
        ].join('\n\n')
      ),
      buildOpenMenuCtaPayload(),
      buildQuickMenuButtons(),
    ]
  }

  if (/pagamento|pagar|pix|cartao|dinheiro|mb ?way/.test(q)) {
    return [
      textPayload('O pagamento é *combinado direto conosco aqui no WhatsApp*, após confirmarmos os detalhes e a data da sua encomenda!'),
      buildQuickMenuButtons(),
    ]
  }

  if (/retira|entrega|frete|taxa|endereco|onde fica|buscar/.test(q) && !/pronta/.test(q)) {
    return [
      textPayload('Trabalhamos com *retirada no local* e *entrega* (em regiões e horários combinados no pedido). No carrinho do site você já pode escolher a melhor opção!'),
      buildOpenMenuCtaPayload(),
      buildQuickMenuButtons(),
    ]
  }

  if (/conserva|validade|geladeira|dura|dias/.test(q)) {
    const matched = findMatchingItem(q, items)
    if (matched?.conservation) {
      return [textPayload(`*Conservação — ${matched.name}:*\n${matched.conservation}`), buildQuickMenuButtons()]
    }
    return [textPayload('Nossos brownies geralmente se mantêm frescos por *3 a 5 dias* em local fresco e seco (itens com morango devem ficar refrigerados). Me diga o doce para confirmar!'), buildQuickMenuButtons()]
  }

  if (/alerg|gluten|lactose|leite|ovo|castanha|amendoim|avela/.test(q)) {
    const matched = findMatchingItem(q, items)
    if (matched?.allergens) {
      return [textPayload(`*Alergênicos — ${matched.name}:*\n${matched.allergens}`), buildQuickMenuButtons()]
    }
    return [textPayload('A maioria dos nossos doces contém *ovos, leite e glúten* (alguns têm castanhas ou avelã). Me diga o nome do item para verificar certinho!'), buildQuickMenuButtons()]
  }

  // --- Seleção de categoria específica via lista (cat_ID) ---
  if (actionId.startsWith('cat_')) {
    const catId = actionId.slice(4)
    const cat = visibleCats.find((c) => c.id === catId)
    const catItems = items.filter((d) => d.category_id === catId)
    if (cat && catItems.length > 0) {
      return [
        textPayload(`*${cat.name}*\n\n${catItems.map(formatItemLine).join('\n\n')}`),
        buildOpenMenuCtaPayload(),
        buildQuickMenuButtons(),
      ]
    }
    return [textPayload('Nenhum item visível nesta categoria no momento.'), buildMainMenuMessage(visibleCats, openStatus)]
  }

  // --- Ver cardápio completo (com quebra por categoria se for grande) ---
  if (actionId === 'menu_cardapio' || /cardapio|catalogo|menu|lista|preco|valor|^1$/.test(q)) {
    if (!config || items.length === 0) {
      return [buildOpenMenuCtaPayload('Nosso cardápio está sendo atualizado agora. Veja tudo no site:')]
    }

    const grouped = visibleCats.length > 0
      ? visibleCats
          .map((c) => {
            const list = items.filter((d) => d.category_id === c.id)
            if (list.length === 0) return ''
            return `*${c.name}*\n${list.map(formatItemLine).join('\n')}`
          })
          .filter(Boolean)
          .join('\n\n')
      : items.map(formatItemLine).join('\n')

    if (grouped.length > MAX_TEXT_LEN && visibleCats.length > 1) {
      return [buildCategoryListMessage(visibleCats, items), buildOpenMenuCtaPayload()]
    }

    return [
      textPayload(`*Cardápio Tete Cake's*\n\n${grouped}`),
      buildOpenMenuCtaPayload('Para uma visualização melhor com fotos, acesse nosso site:'),
      buildQuickMenuButtons(),
    ]
  }

  // --- Pronta entrega ---
  if (actionId === 'menu_pronta' || /pronta|hoje|agora|estoque|disponiv|^2$/.test(q)) {
    if (prontaList.length === 0) {
      return [
        textPayload('Hoje estamos sem itens à *pronta entrega* no estoque, mas aceitamos encomendas!'),
        buildOpenMenuCtaPayload('Confira o cardápio completo no site:'),
        buildQuickMenuButtons(),
      ]
    }
    return [
      textPayload(`*Pronta entrega disponível agora:*\n\n${prontaList.map(formatItemLine).join('\n\n')}`),
      buildOpenMenuCtaPayload(),
      buildQuickMenuButtons(),
    ]
  }

  // --- Horários e prazos ---
  if (actionId === 'menu_horarios' || /horario|agenda|dia|quando|abre|funciona|prazo|anteced|^3$/.test(q)) {
    const schedText = formatScheduleLines(schedule)
    const statusText = openStatus?.text ? `${openStatus.text}\n\n` : ''
    return [
      textPayload(
        `${statusText}*Horários de atendimento:*\n${schedText}\n\n_Itens sob encomenda informam o prazo mínimo de antecedência (ex.: 2 dias)._`
      ),
      buildOpenMenuCtaPayload(),
      buildQuickMenuButtons(),
    ]
  }

  // --- Categoria por texto ---
  const matchedCat = visibleCats.find((c) => q.includes(normalize(c.name)))
  if (matchedCat) {
    const catItems = items.filter((d) => d.category_id === matchedCat.id || normalize(d.category) === normalize(matchedCat.name))
    if (catItems.length > 0) {
      return [
        textPayload(`*${matchedCat.name}*:\n\n${catItems.map(formatItemLine).join('\n\n')}`),
        buildOpenMenuCtaPayload(),
        buildQuickMenuButtons(),
      ]
    }
  }

  // --- Item específico por texto ---
  const matchedItem = findMatchingItem(q, items)
  if (matchedItem) {
    const details = [formatItemLine(matchedItem)]
    if (matchedItem.description) details.push(matchedItem.description)
    if (matchedItem.serves) details.push(`Serve aproximadamente: *${matchedItem.serves}*`)
    return [
      textPayload(details.join('\n\n')),
      buildOpenMenuCtaPayload('Quer escolher quantidade e data? Abra o cardápio:'),
      buildQuickMenuButtons(),
    ]
  }

  // --- Saudação / fallback -> Menu clicável com status aberto/fechado ---
  return [buildMainMenuMessage(visibleCats, openStatus)]
}

async function markMessageAsRead(messageId) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID
  if (!token || !phoneNumberId || !messageId) return
  try {
    await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        status: 'read',
        message_id: messageId,
      }),
    })
  } catch {}
}

async function sendWhatsAppPayload(to, payload) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID
  if (!token || !phoneNumberId) {
    console.log('[whatsapp-webhook] Credenciais da Meta não configuradas. Envio seria:', { to, payload })
    return
  }

  const res = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      ...payload,
    }),
  })

  if (!res.ok) {
    const body = await res.text()
    console.error('[whatsapp-webhook] Erro ao enviar mensagem:', res.status, body)
  }
}

export async function handler(event) {
  if (event.httpMethod === 'GET') {
    const params = event.queryStringParameters || {}
    const mode = params['hub.mode']
    const token = params['hub.verify_token']
    const challenge = params['hub.challenge']
    const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN

    if (mode === 'subscribe' && verifyToken && token === verifyToken) {
      return { statusCode: 200, body: challenge || '' }
    }
    return { statusCode: 403, body: 'Forbidden' }
  }

  if (event.httpMethod === 'POST') {
    const appSecret = process.env.WHATSAPP_APP_SECRET
    const signature = event.headers['x-hub-signature-256'] || event.headers['X-Hub-Signature-256'] || ''
    if (!verifyMetaSignature(event.body || '', signature, appSecret)) {
      console.error('[whatsapp-webhook] Assinatura X-Hub-Signature-256 inválida.')
      return { statusCode: 401, body: 'Invalid signature' }
    }

    try {
      const body = JSON.parse(event.body || '{}')
      const entry = body.entry?.[0]
      const change = entry?.changes?.[0]
      const message = change?.value?.messages?.[0]

      if (message) {
        const config = getSupabaseConfig()
        const messageId = message.id
        const from = message.from
        const msgType = message.type || 'text'

        // Evita respostas duplicadas se a Meta reenviar o webhook
        if (await isDuplicateMessage(config, messageId)) {
          return { statusCode: 200, body: 'DUPLICATE_IGNORED' }
        }

        // Marca como lida (dois risquinhos azuis)
        await markMessageAsRead(messageId)

        let userText = ''
        let actionId = ''
        if (msgType === 'text') {
          userText = message.text?.body || ''
        } else if (msgType === 'interactive') {
          const inter = message.interactive
          if (inter?.type === 'button_reply') {
            actionId = inter.button_reply?.id || ''
            userText = inter.button_reply?.title || ''
          } else if (inter?.type === 'list_reply') {
            actionId = inter.list_reply?.id || ''
            userText = inter.list_reply?.title || ''
          }
        }

        // Se o bot estiver pausado para este número (atendimento humano), não interrompe
        const wantsResume = /^#?bot$|^#?menu$/.test(normalize(userText))
        if (!wantsResume && !actionId && (await isBotPaused(config, from))) {
          return { statusCode: 200, body: 'BOT_PAUSED' }
        }

        const replies = await buildReplies(userText, actionId, msgType, from)
        for (const payload of replies) {
          await sendWhatsAppPayload(from, payload)
        }
      }

      return { statusCode: 200, body: 'EVENT_RECEIVED' }
    } catch (err) {
      console.error('[whatsapp-webhook] Erro:', err)
      return { statusCode: 200, body: 'EVENT_RECEIVED' }
    }
  }

  return { statusCode: 405, body: 'Method Not Allowed' }
}
