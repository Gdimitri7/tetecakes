// Netlify Function: /.netlify/functions/whatsapp-webhook
// Webhook oficial para a WhatsApp Cloud API (Meta).
// URL pública no Netlify:
//   https://tetecakess.netlify.app/.netlify/functions/whatsapp-webhook

function getSupabaseConfig() {
  const url = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ''
  ).replace(/\/+$/, '')
  const key = process.env.SUPABASE_SERVICE_KEY || ''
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
  if (openDays.length === 0) return 'Consulte nosso horário pelo atendimento.'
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

const SITE_URL = process.env.SITE_URL || 'https://tetecakess.netlify.app'
const MENU_URL = `${SITE_URL.replace(/\/+$/, '')}/cardapio`

export async function buildReply(userText) {
  const q = normalize(userText)
  const config = getSupabaseConfig()

  if (!config) {
    return [
      "Olá! Bem-vindo(a) à *Tete Cake's*!",
      `Você pode ver nosso cardápio completo e montar seu pedido pelo site:\n${MENU_URL}`,
      'Se preferir, me diga aqui o item que você procura!',
    ].join('\n\n')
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

  // 1) Se o cliente perguntar por um item específico (ex.: "Quero o Clássico de Camadas")
  const matchedItem = findMatchingItem(q, items)
  if (matchedItem && !/^1$|^2$|^3$|cardapio|menu/.test(q)) {
    const details = [formatItemLine(matchedItem)]
    if (matchedItem.description) details.push(matchedItem.description)
    if (matchedItem.serves) details.push(`Serve aproximadamente: *${matchedItem.serves}*`)
    details.push('Para confirmar sua encomenda, me diga a *quantidade*, se prefere *retirada ou entrega* e a *data desejada*!')
    return details.join('\n\n')
  }

  // 2) Se o cliente perguntar por uma categoria específica (ex.: "personalizados", "doces", "salgados")
  const matchedCat = visibleCats.find((c) => q.includes(normalize(c.name)))
  if (matchedCat) {
    const catItems = items.filter((d) => d.category_id === matchedCat.id || normalize(d.category) === normalize(matchedCat.name))
    if (catItems.length === 0) {
      return `No momento não temos itens visíveis em *${matchedCat.name}*. Responda *1* para ver todo o cardápio!`
    }
    return `*${matchedCat.name}*:\n\n${catItems.map(formatItemLine).join('\n\n')}\n\nQual você gostaria de encomendar?`
  }

  const wantsPronta = /pronta|hoje|agora|estoque|disponiv|^2$/.test(q)
  const wantsSchedule = /horario|agenda|dia|quando|abre|funciona|prazo|anteced|^3$/.test(q)
  const wantsMenu = /cardapio|catalogo|comida|doce|bolo|salgado|preco|valor|menu|lista|site|link|^1$/.test(q)

  if (wantsPronta && !wantsSchedule) {
    if (prontaList.length === 0) {
      return `Hoje estamos sem itens à *pronta entrega* no estoque, mas aceitamos encomendas!\n\nVeja o cardápio completo no site:\n${MENU_URL}`
    }
    return `Temos estes itens à *pronta entrega* agora:\n\n${prontaList.map(formatItemLine).join('\n\n')}\n\nOu veja tudo no site:\n${MENU_URL}`
  }

  if (wantsSchedule && !wantsPronta) {
    const schedText = formatScheduleLines(schedule)
    return `Nosso horário de atendimento:\n\n${schedText}\n\nPara ver o cardápio, preços e prazos mínimos de encomenda, acesse:\n${MENU_URL}`
  }

  if (wantsMenu) {
    if (items.length === 0) {
      return `Acesse nosso site para ver o cardápio e fazer seu pedido:\n${MENU_URL}`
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

    return `Nosso *Cardápio Tete Cake's*:\n\n${grouped}\n\nPara escolher com fotos e montar o pedido, acesse nosso site:\n${MENU_URL}`
  }

  const catHint = visibleCats.length > 0
    ? `\nCategorias: ${visibleCats.map((c) => `*${c.name}*`).join(', ')}`
    : ''

  return [
    "Olá! Bem-vindo(a) à *Tete Cake's*!",
    `Veja nosso cardápio completo, escolha os itens e faça seu pedido direto pelo site:\n${MENU_URL}`,
    `Ou responda aqui:\n*1* - Ver cardápio no WhatsApp\n*2* - Ver *pronta entrega*\n*3* - Ver *horários e prazos*${catHint}`,
  ].join('\n\n')
}

async function sendWhatsAppMessage(to, text) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID
  if (!token || !phoneNumberId) {
    console.log('[whatsapp-webhook] Credenciais da Meta não configuradas. Resposta seria:', { to, text })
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
      type: 'text',
      text: { body: text },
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

      if (message && message.type === 'text') {
        const from = message.from
        const text = message.text?.body || ''
        const reply = await buildReply(text)
        await sendWhatsAppMessage(from, reply)
      }

      return { statusCode: 200, body: 'EVENT_RECEIVED' }
    } catch (err) {
      console.error('[whatsapp-webhook] Erro:', err)
      return { statusCode: 200, body: 'EVENT_RECEIVED' }
    }
  }

  return { statusCode: 405, body: 'Method Not Allowed' }
}
