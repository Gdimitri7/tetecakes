// Netlify Function: GET/POST /.netlify/functions/catalog
// Lê e salva catálogo (com categoryId, estoque, pronta entrega e minNoticeDays),
// categorias dinâmicas, agenda semanal, datas e textos no Supabase.

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, x-admin-token',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8',
}

function json(statusCode, body) {
  return {
    statusCode,
    headers: CORS_HEADERS,
    body: JSON.stringify(body),
  }
}

function getSupabaseConfig() {
  const rawUrl = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ''
  ).trim()
  // Evita /rest/v1 duplicado ou barra sobrando no final (causa PGRST125)
  const url = rawUrl.replace(/\/+$/, '').replace(/\/rest\/v1$/i, '')
  const key = (process.env.SUPABASE_SERVICE_KEY || '').trim()
  if (!url || !key) return null
  return { url, key }
}

async function sbFetch(config, path, options = {}) {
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
    const text = await res.text()
    throw new Error(`Supabase ${res.status}: ${text}`)
  }
  const raw = await res.text()
  return raw ? JSON.parse(raw) : null
}

function buildNotInFilter(ids) {
  // PostgREST espera aspas e vírgulas literais no operador not.in.(...) — não usar encodeURIComponent nas vírgulas/aspas
  const safe = ids
    .map((id) => String(id).replace(/[^a-zA-Z0-9_-]/g, ''))
    .filter(Boolean)
  if (safe.length === 0) return null
  return `not.in.(${safe.join(',')})`
}

function mapRowToDoce(row) {
  return {
    id: row.id,
    categoryId: row.category_id || 'doces',
    name: row.name,
    category: row.category || 'Doce',
    description: row.description || '',
    image: row.image || '/imagens/logo.jpeg',
    price: row.price || '',
    stock: typeof row.stock === 'number' ? row.stock : undefined,
    minNoticeDays: typeof row.min_notice_days === 'number' ? row.min_notice_days : undefined,
    serves: row.serves || '',
    ingredients: row.ingredients || '',
    allergens: row.allergens || '',
    conservation: row.conservation || '',
    active: row.active !== false,
    prontaEntrega: Boolean(row.pronta_entrega),
  }
}

function mapDoceToRow(doce) {
  return {
    id: String(doce.id),
    category_id: String(doce.categoryId || 'doces'),
    name: String(doce.name || 'Novo item'),
    category: String(doce.category || 'Comida'),
    description: String(doce.description || ''),
    image: String(doce.image || '/imagens/logo.jpeg'),
    price: doce.price ? String(doce.price) : '',
    stock: typeof doce.stock === 'number' && Number.isFinite(doce.stock) ? Math.max(0, Math.floor(doce.stock)) : null,
    min_notice_days: typeof doce.minNoticeDays === 'number' && Number.isFinite(doce.minNoticeDays) ? Math.max(0, Math.floor(doce.minNoticeDays)) : null,
    serves: String(doce.serves || ''),
    ingredients: String(doce.ingredients || ''),
    allergens: String(doce.allergens || ''),
    conservation: String(doce.conservation || ''),
    active: doce.active !== false,
    pronta_entrega: Boolean(doce.prontaEntrega),
    updated_at: new Date().toISOString(),
  }
}

function mapRowToCategory(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description || '',
    visible: row.visible !== false,
  }
}

function mapRowToSchedule(row) {
  return {
    day: row.day,
    short: row.short,
    open: Boolean(row.open),
    start: row.start_time || '07:00',
    end: row.end_time || '20:00',
  }
}

function mapRowToDate(row) {
  return {
    date: row.date,
    label: row.label || row.date,
    slots: typeof row.slots === 'number' ? row.slots : 0,
    active: row.active !== false,
  }
}

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') {
    return json(204, {})
  }

  const config = getSupabaseConfig()
  if (!config) {
    return json(200, {
      source: 'unconfigured',
      message: 'Supabase não configurado. Usando dados locais do navegador.',
    })
  }

  try {
    if (event.httpMethod === 'GET') {
      const [docesRows, catRows, schedRows, datesRows, textsRows] = await Promise.all([
        sbFetch(config, 'doces?select=*&order=name.asc'),
        sbFetch(config, 'categories?select=*&order=name.asc').catch(() => []),
        sbFetch(config, 'work_schedule?select=*&order=day_index.asc').catch(() => []),
        sbFetch(config, 'available_dates?select=*&order=date.asc').catch(() => []),
        sbFetch(config, 'site_texts?select=*'),
      ])

      const texts = {}
      for (const row of textsRows || []) {
        texts[row.key] = row.value
      }

      return json(200, {
        source: 'supabase',
        catalog: (docesRows || []).map(mapRowToDoce),
        categories: (catRows || []).map(mapRowToCategory),
        schedule: (schedRows || []).map(mapRowToSchedule),
        dates: (datesRows || []).map(mapRowToDate),
        texts,
      })
    }

    if (event.httpMethod === 'POST' || event.httpMethod === 'PUT') {
      const expectedToken = process.env.ADMIN_TOKEN
      if (expectedToken) {
        const provided =
          event.headers['x-admin-token'] ||
          event.headers['X-Admin-Token'] ||
          ''
        if (provided !== expectedToken) {
          return json(401, { error: 'Token do painel inválido ou ausente.' })
        }
      }

      const payload = JSON.parse(event.body || '{}')

      if (Array.isArray(payload.categories)) {
        const rows = payload.categories.map((c) => ({
          id: String(c.id),
          name: String(c.name),
          description: String(c.description || ''),
          visible: c.visible !== false,
          updated_at: new Date().toISOString(),
        }))
        if (rows.length > 0) {
          await sbFetch(config, 'categories?on_conflict=id', {
            method: 'POST',
            headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
            body: JSON.stringify(rows),
          })
          const filter = buildNotInFilter(rows.map((r) => r.id))
          if (filter) {
            await sbFetch(config, `categories?id=${filter}`, { method: 'DELETE' }).catch(() => null)
          }
        }
      }

      if (Array.isArray(payload.catalog)) {
        const rows = payload.catalog.map(mapDoceToRow)
        if (rows.length > 0) {
          await sbFetch(config, 'doces?on_conflict=id', {
            method: 'POST',
            headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
            body: JSON.stringify(rows),
          })
          const filter = buildNotInFilter(rows.map((r) => r.id))
          if (filter) {
            await sbFetch(config, `doces?id=${filter}`, { method: 'DELETE' }).catch(() => null)
          }
        }
      }

      if (Array.isArray(payload.schedule)) {
        const rows = payload.schedule.map((d, idx) => ({
          day_index: idx,
          day: String(d.day),
          short: String(d.short),
          open: Boolean(d.open),
          start_time: String(d.start || '07:00'),
          end_time: String(d.end || '20:00'),
          updated_at: new Date().toISOString(),
        }))
        if (rows.length > 0) {
          await sbFetch(config, 'work_schedule?on_conflict=day_index', {
            method: 'POST',
            headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
            body: JSON.stringify(rows),
          })
        }
      }

      if (Array.isArray(payload.dates)) {
        const rows = payload.dates.map((d) => ({
          date: String(d.date),
          label: String(d.label || d.date),
          slots: typeof d.slots === 'number' && Number.isFinite(d.slots) ? Math.max(0, Math.floor(d.slots)) : 0,
          active: d.active !== false,
          updated_at: new Date().toISOString(),
        }))
        if (rows.length > 0) {
          await sbFetch(config, 'available_dates?on_conflict=date', {
            method: 'POST',
            headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
            body: JSON.stringify(rows),
          })
        }
      }

      if (payload.texts && typeof payload.texts === 'object') {
        const rows = Object.entries(payload.texts).map(([key, value]) => ({
          key,
          value: String(value ?? ''),
          updated_at: new Date().toISOString(),
        }))
        if (rows.length > 0) {
          await sbFetch(config, 'site_texts?on_conflict=key', {
            method: 'POST',
            headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
            body: JSON.stringify(rows),
          })
        }
      }

      return json(200, { ok: true, source: 'supabase' })
    }

    return json(405, { error: 'Método não permitido.' })
  } catch (err) {
    console.error('[catalog]', err)
    return json(500, { error: err.message || 'Erro interno.' })
  }
}
