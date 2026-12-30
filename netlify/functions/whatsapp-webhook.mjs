// Netlify Function: /.netlify/functions/whatsapp-webhook
// Bot interativo oficial da Tete Cake's (Meta WhatsApp Cloud API).
// - Menu inicial com LISTA CLICÁVEL (cliente não precisa digitar):
//     • Ver cardápio completo no WhatsApp (+ link do site no final)
//     • Pronta entrega
//     • Horários e prazos
//     • Falar com atendente
// - Fluxo de confirmação de pedido vindo do carrinho com BOTÕES CLICÁVEIS:
//     • Confirmar encomenda
//     • Alterar pedido

const SITE_URL = (process.env.SITE_URL || 'https://tetecakess.netlify.app').replace(/\/+$/, '')
const MENU_URL = `${SITE_URL}/cardapio`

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

async function sbSelect(config, path) {
  try {
    const res = await fetch(`${config.url}/rest/v1/${path}`, {
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
      },
    })
    if (!res.ok) {
      const errText = await res.text().catch(() => '')
      console.error('[whatsapp-webhook] Supabase HTTP', res.status, path, errText)
      return []
    }
    return await res.json()
  } catch (err) {
    console.error('[whatsapp-webhook] Erro ao consultar Supabase:', path, err)
    return []
  }
}

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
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

function buildMainMenuMessage(visibleCats = []) {
  const catNames = visibleCats.length > 0
    ? ` (${visibleCats.map((c) => c.name).join(', ')})`
    : ''

  return {
    type: 'interactive',
    interactive: {
      type: 'list',
      header: { type: 'text', text: "Tete Cake's" },
      body: {
        text: "Olá! Bem-vindo(a) à *Tete Cake's*!\nEscolha uma opção abaixo sem precisar digitar:",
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

function textPayload(body) {
  return { type: 'text', text: { body } }
}

function findMatchingItem(queryNorm, items) {
  const stopWords = new Set(['o', 'a', 'os', 'as', 'de', 'do', 'da', 'quero', 'queria', 'tem', 'voce', 'voces', 'um', 'uma', 'por', 'favor', 'para', 'com', 'no', 'na'])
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

// Retorna um array de payloads (mensagens) para enviar na ordem
export async function buildReplies(userText, actionId = '') {
  const q = normalize(userText)

  // --- Respostas de botões de confirmação de pedido ---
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

  // --- Se veio um pedido montado no carrinho/site ---
  if (!actionId && isOrderFromSite(userText)) {
    return [buildOrderConfirmMessage(userText)]
  }

  const config = getSupabaseConfig()

  // --- Falar com atendente ---
  if (actionId === 'menu_atendente' || /atendente|agente|humano|pessoa|falar com/.test(q)) {
    let schedNote = ''
    if (config) {
      const schedule = await sbSelect(config, 'work_schedule?select=day_index,day,short,open,start_time,end_time&order=day_index.asc')
      if (schedule.length > 0) {
        schedNote = `\n\n_Horário de atendimento:_\n${formatScheduleLines(schedule)}`
      }
    }
    return [
      textPayload(
        `Perfeito! Já avisamos a nossa equipe — em breve um dos nossos atendentes vai responder por aqui.${schedNote}`
      ),
    ]
  }

  if (!config) {
    if (actionId === 'menu_cardapio' || /cardapio|catalogo|menu|^1$/.test(q)) {
      return [
        textPayload(
          `Nosso cardápio automático está sendo sincronizado agora.\n\nPara uma visualização melhor, acesse nosso site:\n${MENU_URL}`
        ),
      ]
    }
    return [buildMainMenuMessage()]
  }

  const [doces, categories, schedule] = await Promise.all([
    sbSelect(config, 'doces?select=id,category_id,name,category,description,price,stock,min_notice_days,serves,pronta_entrega,active&active=eq.true&order=name.asc'),
    sbSelect(config, 'categories?select=id,name,visible&visible=eq.true&order=name.asc'),
    sbSelect(config, 'work_schedule?select=day_index,day,short,open,start_time,end_time&order=day_index.asc'),
  ])

  const visibleCats = Array.isArray(categories) ? categories : []
  const allowedCatIds = visibleCats.length > 0 ? new Set(visibleCats.map((c) => c.id)) : null
  const items = (Array.isArray(doces) ? doces : []).filter(
    (d) => !allowedCatIds || !d.category_id || allowedCatIds.has(d.category_id)
  )
  const prontaList = items.filter((d) => d.pronta_entrega && (d.stock == null || d.stock > 0))

  // --- Opção: Ver cardápio completo no WhatsApp + link do site no final ---
  const wantsMenu =
    actionId === 'menu_cardapio' ||
    /cardapio|catalogo|menu|lista|preco|valor|^1$/.test(q)

  if (wantsMenu) {
    if (items.length === 0) {
      return [
        textPayload(`Nosso cardápio está sendo atualizado agora.\n\nPara uma visualização melhor, acesse nosso site:\n${MENU_URL}`),
      ]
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

    return [
      textPayload(`*Cardápio Tete Cake's*\n\n${grouped}\n\nPara uma visualização melhor, acesse nosso site:\n${MENU_URL}`),
      buildQuickMenuButtons(),
    ]
  }

  // --- Opção: Pronta entrega ---
  const wantsPronta =
    actionId === 'menu_pronta' ||
    /pronta|hoje|agora|estoque|disponiv|^2$/.test(q)

  if (wantsPronta) {
    if (prontaList.length === 0) {
      return [
        textPayload('Hoje estamos sem itens à *pronta entrega* no estoque, mas aceitamos encomendas!\n\nToque abaixo para ver o cardápio ou falar com um atendente.'),
        buildQuickMenuButtons(),
      ]
    }
    return [
      textPayload(`*Pronta entrega disponível agora:*\n\n${prontaList.map(formatItemLine).join('\n\n')}\n\nPara uma visualização melhor, acesse nosso site:\n${MENU_URL}`),
      buildQuickMenuButtons(),
    ]
  }

  // --- Opção: Horários e prazos ---
  const wantsSchedule =
    actionId === 'menu_horarios' ||
    /horario|agenda|dia|quando|abre|funciona|prazo|anteced|^3$/.test(q)

  if (wantsSchedule) {
    const schedText = formatScheduleLines(schedule)
    return [
      textPayload(
        `*Horários de atendimento:*\n\n${schedText}\n\n_Itens sob encomenda indicam o prazo mínimo de antecedência (ex.: 2 dias)._\n\nPara uma visualização melhor, acesse nosso site:\n${MENU_URL}`
      ),
      buildQuickMenuButtons(),
    ]
  }

  // --- Pergunta por categoria específica ---
  const matchedCat = visibleCats.find((c) => q.includes(normalize(c.name)))
  if (matchedCat) {
    const catItems = items.filter((d) => d.category_id === matchedCat.id || normalize(d.category) === normalize(matchedCat.name))
    if (catItems.length === 0) {
      return [
        textPayload(`No momento não temos itens visíveis em *${matchedCat.name}*.`),
        buildMainMenuMessage(visibleCats),
      ]
    }
    return [
      textPayload(`*${matchedCat.name}*:\n\n${catItems.map(formatItemLine).join('\n\n')}\n\nPara uma visualização melhor, acesse nosso site:\n${MENU_URL}`),
      buildQuickMenuButtons(),
    ]
  }

  // --- Pergunta por item específico ---
  const matchedItem = findMatchingItem(q, items)
  if (matchedItem) {
    const details = [formatItemLine(matchedItem)]
    if (matchedItem.description) details.push(matchedItem.description)
    if (matchedItem.serves) details.push(`Serve aproximadamente: *${matchedItem.serves}*`)
    details.push(`Para uma visualização melhor ou montar seu pedido, acesse nosso site:\n${MENU_URL}`)
    return [textPayload(details.join('\n\n')), buildQuickMenuButtons()]
  }

  // --- Saudação / fallback -> Menu clicável (Lista interativa) ---
  return [buildMainMenuMessage(visibleCats)]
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
    try {
      const body = JSON.parse(event.body || '{}')
      const entry = body.entry?.[0]
      const change = entry?.changes?.[0]
      const message = change?.value?.messages?.[0]

      if (message) {
        const from = message.from
        let userText = ''
        let actionId = ''

        if (message.type === 'text') {
          userText = message.text?.body || ''
        } else if (message.type === 'interactive') {
          const inter = message.interactive
          if (inter?.type === 'button_reply') {
            actionId = inter.button_reply?.id || ''
            userText = inter.button_reply?.title || ''
          } else if (inter?.type === 'list_reply') {
            actionId = inter.list_reply?.id || ''
            userText = inter.list_reply?.title || ''
          }
        }

        if (userText || actionId) {
          const replies = await buildReplies(userText, actionId)
          for (const payload of replies) {
            await sendWhatsAppPayload(from, payload)
          }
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
