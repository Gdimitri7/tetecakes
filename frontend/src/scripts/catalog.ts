export interface Category {
  id: string
  name: string
  description?: string
  visible: boolean
}

export interface Doce {
  id: string
  categoryId?: string
  name: string
  category: string
  description: string
  image: string
  price?: string
  stock?: number
  serves?: string
  ingredients?: string
  allergens?: string
  conservation?: string
  active?: boolean
  prontaEntrega?: boolean
  minNoticeDays?: number
}

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'doces',
    name: 'Doces',
    description: 'Brownies e doces artesanais feitos à mão.',
    visible: true,
  },
  {
    id: 'personalizados',
    name: 'Personalizados',
    description: 'Bolos feitos sob medida para a sua comemoração. Valor sob consulta conforme tema e recheio.',
    visible: true,
  },
  {
    id: 'salgados',
    name: 'Salgados',
    description: 'Opções salgadas sob encomenda.',
    visible: false,
  },
]

export interface AvailableDate {
  date: string // YYYY-MM-DD
  label: string
  slots: number
  active: boolean
}

export interface WorkDaySchedule {
  day: string
  short: string
  open: boolean
  start: string // HH:MM
  end: string // HH:MM
}

export const DEFAULT_SCHEDULE: WorkDaySchedule[] = [
  { day: 'Segunda-feira', short: 'Seg', open: true, start: '07:00', end: '20:00' },
  { day: 'Terça-feira', short: 'Ter', open: true, start: '07:00', end: '20:00' },
  { day: 'Quarta-feira', short: 'Qua', open: true, start: '07:00', end: '20:00' },
  { day: 'Quinta-feira', short: 'Qui', open: false, start: '07:00', end: '20:00' },
  { day: 'Sexta-feira', short: 'Sex', open: false, start: '07:00', end: '20:00' },
  { day: 'Sábado', short: 'Sáb', open: false, start: '09:00', end: '17:00' },
  { day: 'Domingo', short: 'Dom', open: false, start: '09:00', end: '14:00' },
]

export interface RemoteDataResult {
  source: 'supabase' | 'local' | 'unconfigured'
  catalog: Doce[]
  categories: Category[]
  schedule: WorkDaySchedule[]
  dates: AvailableDate[]
  texts: Record<string, string>
}

export const DEFAULT_CATALOG: Doce[] = [
  {
    id: 'classico',
    categoryId: 'doces',
    name: 'O Clássico de Camadas',
    category: 'Brownie',
    description: 'Brownie denso com recheio de brigadeiro branco e preto, finalizado com mini-brownies de chocolate.',
    image: '/imagens/brownie-classico.jpeg',
    price: '',
    active: true,
    prontaEntrega: false,
    serves: '8 a 10 pessoas',
    ingredients: 'Cacau em pó, chocolate meio amargo, manteiga, ovos, açúcar, brigadeiro branco e preto.',
    allergens: 'Contém ovos, leite, glúten e derivados de soja. Pode conter traços de castanhas.',
    conservation: 'Manter em local fresco e seco, fora da geladeira, por até 5 dias.'
  },
  {
    id: 'festa',
    categoryId: 'doces',
    name: 'O Brownie de Festa',
    category: 'Brownie',
    description: 'Naked brownie coberto com brigadeiro gourmet, morangos frescos e Kinder Bueno.',
    image: '/imagens/brownie-festa.jpeg',
    price: '',
    active: true,
    prontaEntrega: false,
    serves: '12 a 15 pessoas',
    ingredients: 'Cacau, chocolate, manteiga, morangos, Kinder Bueno e brigadeiro gourmet.',
    allergens: 'Contém ovos, leite, glúten e avelã (Kinder Bueno). Pode conter traços de outros frutos secos.',
    conservation: 'Consumir em até 3 dias; manter refrigerado por causa dos morangos.'
  },
  {
    id: 'amor',
    categoryId: 'doces',
    name: 'Mimo de Coração',
    category: 'Brownie',
    description: 'Mini-brownies em formato de coração, com cobertura texturizada de brigadeiro rosa e confeitos delicados.',
    image: '/imagens/brownie-amor.jpeg',
    price: '',
    active: true,
    prontaEntrega: false,
    serves: '6 a 8 pessoas',
    ingredients: 'Cacau, chocolate, leite condensado, corante alimentício rosa e confeitos.',
    allergens: 'Contém ovos, leite e glúten. Pode conter traços de amendoim.',
    conservation: 'Manter em local fresco e seco por até 4 dias.'
  },
  {
    id: 'degustacao',
    categoryId: 'doces',
    name: 'Caixa de Degustação',
    category: 'Brownie',
    description: 'Caixa com mini brownies para provar vários sabores. Perfeita para presentear e compartilhar.',
    image: '/imagens/caixa-degustacao.jpeg',
    price: '',
    active: true,
    prontaEntrega: false,
    serves: '4 a 6 pessoas',
    ingredients: "Variedade dos sabores Tete Cake's em porções individuais.",
    allergens: 'Contém ovos, leite e glúten. Consulte sobre outros ingredientes no ato do pedido.',
    conservation: 'Consumir em até 4 dias em local fresco e seco.'
  },
  {
    id: 'bolo-pers-4',
    categoryId: 'personalizados',
    name: 'Bolo Personalizado (Pequeno)',
    category: 'Personalizados',
    description: 'Bolo artesanal decorado sob medida para comemorações intimistas. Recheio, massa e decoração combinados pelo WhatsApp. Valor sob consulta.',
    image: '/imagens/brownie-amor.jpeg',
    price: 'Sob consulta',
    active: true,
    prontaEntrega: false,
    serves: '4 pessoas',
    ingredients: 'Definidos conforme a sua escolha de massa e recheio.',
    allergens: 'Contém ovos, leite e glúten. Consulte opções específicas no pedido.',
    conservation: 'Manter refrigerado e consumir em até 3 dias.'
  },
  {
    id: 'bolo-pers-10',
    categoryId: 'personalizados',
    name: 'Bolo Personalizado (Médio)',
    category: 'Personalizados',
    description: 'Bolo personalizado ideal para aniversários e encontros em família. Tema, cores e sabores à sua escolha. Valor sob consulta.',
    image: '/imagens/brownie-classico.jpeg',
    price: 'Sob consulta',
    active: true,
    prontaEntrega: false,
    serves: '8 a 10 pessoas',
    ingredients: 'Definidos conforme a sua escolha de massa e recheio.',
    allergens: 'Contém ovos, leite e glúten. Consulte opções específicas no pedido.',
    conservation: 'Manter refrigerado e consumir em até 3 dias.'
  },
  {
    id: 'bolo-pers-20',
    categoryId: 'personalizados',
    name: 'Bolo Personalizado (Grande)',
    category: 'Personalizados',
    description: 'Bolo de festa personalizado para celebrar grandes momentos. Acabamento artesanal e recheio generoso. Valor sob consulta.',
    image: '/imagens/brownie-festa.jpeg',
    price: 'Sob consulta',
    active: true,
    prontaEntrega: false,
    serves: '15 a 20 pessoas',
    ingredients: 'Definidos conforme a sua escolha de massa e recheio.',
    allergens: 'Contém ovos, leite e glúten. Consulte opções específicas no pedido.',
    conservation: 'Manter refrigerado e consumir em até 3 dias.'
  }
]

export const DEFAULT_DATES: AvailableDate[] = []

export const DEFAULT_TEXTS: Record<string, string> = {
  horario: 'Seg, Ter, Qua: 07:00 às 20:00',
  entrega: 'Entregamos em regiões e horários combinados no ato do pedido.',
  pagamento: 'A combinar pelo WhatsApp',
  cancelamento: 'Pedidos podem ser alterados ou cancelados com até 12 horas de antecedência.',
  docesLabel: 'Cardápio',
  docesTitle: 'Nossos doces',
  docesIntro: 'Encomende pelo WhatsApp e escolha o seu favorito.',
  catalogEmpty: 'Ainda não há doces cadastrados.'
}

const CATALOG_KEY = 'tetecakes:catalog'
const CATEGORIES_KEY = 'tetecakes:categories'
const DATES_KEY = 'tetecakes:dates'
const SCHEDULE_KEY = 'tetecakes:schedule'
const TEXTS_KEY = 'tetecakes:texts'

export function getCategories(): Category[] {
  try {
    const saved = localStorage.getItem(CATEGORIES_KEY)
    if (saved) {
      const parsed = JSON.parse(saved) as Category[]
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Garante que a categoria Personalizados apareça mesmo com cache antigo
        if (!parsed.some((c) => c.id === 'personalizados')) {
          const pers = DEFAULT_CATEGORIES.find((c) => c.id === 'personalizados')
          if (pers) return [...parsed, { ...pers }]
        }
        return parsed
      }
    }
  } catch {}
  return DEFAULT_CATEGORIES.map((c) => ({ ...c }))
}

export function saveCategories(categories: Category[]) {
  try {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories))
  } catch {}
}
const ADMIN_TOKEN_KEY = 'tetecakes:admin-token'
const INLINE_SESSION_KEY = 'tetecakes:inline-admin-unlocked'
const API_URL = '/.netlify/functions/catalog'

export function isInlineAdminUnlocked(): boolean {
  try {
    return localStorage.getItem(INLINE_SESSION_KEY) === '1' || sessionStorage.getItem(INLINE_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export function getCatalog(): Doce[] {
  try {
    const saved = localStorage.getItem(CATALOG_KEY)
    if (saved) {
      const parsed = JSON.parse(saved) as Doce[]
      if (Array.isArray(parsed)) {
        // Garante os 3 bolos personalizados iniciais mesmo com cache antigo
        const seedIds = ['bolo-pers-4', 'bolo-pers-10', 'bolo-pers-20']
        const missing = DEFAULT_CATALOG.filter((d) => seedIds.includes(d.id) && !parsed.some((p) => p.id === d.id))
        return missing.length > 0 ? [...parsed, ...missing] : parsed
      }
    }
  } catch {}
  return DEFAULT_CATALOG
}

export function saveCatalog(catalog: Doce[]) {
  try {
    localStorage.setItem(CATALOG_KEY, JSON.stringify(catalog))
  } catch {}
}

export function getDates(): AvailableDate[] {
  try {
    const saved = localStorage.getItem(DATES_KEY)
    if (saved) return JSON.parse(saved) as AvailableDate[]
  } catch {}
  return DEFAULT_DATES
}

export function saveDates(dates: AvailableDate[]) {
  try {
    localStorage.setItem(DATES_KEY, JSON.stringify(dates))
  } catch {}
}

export function getSchedule(): WorkDaySchedule[] {
  try {
    const saved = localStorage.getItem(SCHEDULE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved) as WorkDaySchedule[]
      if (Array.isArray(parsed) && parsed.length === 7) return parsed
    }
  } catch {}
  return DEFAULT_SCHEDULE.map((d) => ({ ...d }))
}

export function saveSchedule(schedule: WorkDaySchedule[]) {
  try {
    localStorage.setItem(SCHEDULE_KEY, JSON.stringify(schedule))
  } catch {}
}

export function dayHours(day: WorkDaySchedule): number {
  if (!day.open || !day.start || !day.end) return 0
  const [sh, sm] = day.start.split(':').map(Number)
  const [eh, em] = day.end.split(':').map(Number)
  if (![sh, sm, eh, em].every(Number.isFinite)) return 0
  const diff = (eh * 60 + em) - (sh * 60 + sm)
  return diff > 0 ? diff / 60 : 0
}

export function totalWeeklyHours(schedule: WorkDaySchedule[]): number {
  return schedule.reduce((sum, d) => sum + dayHours(d), 0)
}

export function formatHours(hours: number): string {
  const whole = Math.floor(hours)
  const mins = Math.round((hours - whole) * 60)
  if (mins === 0) return `${whole}h`
  return `${whole}h${String(mins).padStart(2, '0')}`
}

export function summarizeSchedule(schedule: WorkDaySchedule[]): string {
  const openDays = schedule.filter((d) => d.open && dayHours(d) > 0)
  if (openDays.length === 0) return 'Agenda fechada no momento'

  const allSame = openDays.every((d) => d.start === openDays[0].start && d.end === openDays[0].end)
  if (allSame) {
    const labels = openDays.map((d) => d.short).join(', ')
    return `${labels}: ${openDays[0].start} às ${openDays[0].end}`
  }

  return openDays.map((d) => `${d.short} ${d.start}-${d.end}`).join(' · ')
}

export function getTexts(): Record<string, string> {
  try {
    const saved = localStorage.getItem(TEXTS_KEY)
    if (saved) return JSON.parse(saved) as Record<string, string>
  } catch {}
  return DEFAULT_TEXTS
}

export function saveTexts(texts: Record<string, string>) {
  try {
    localStorage.setItem(TEXTS_KEY, JSON.stringify(texts))
  } catch {}
}

export function getAdminToken(): string {
  try {
    return localStorage.getItem(ADMIN_TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

export function saveAdminToken(token: string) {
  try {
    localStorage.setItem(ADMIN_TOKEN_KEY, token)
  } catch {}
}

export function formatDateBR(isoDate: string): string {
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  return `${parts[2]}/${parts[1]}/${parts[0]}`
}

export async function loadRemoteData(): Promise<RemoteDataResult> {
  try {
    const res = await fetch(API_URL, { cache: 'no-store' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()

    if (data && data.source === 'supabase') {
      if (Array.isArray(data.catalog)) saveCatalog(data.catalog)
      if (Array.isArray(data.categories) && data.categories.length > 0) saveCategories(data.categories)
      if (Array.isArray(data.schedule) && data.schedule.length === 7) saveSchedule(data.schedule)
      if (Array.isArray(data.dates)) saveDates(data.dates)
      if (data.texts && typeof data.texts === 'object' && Object.keys(data.texts).length > 0) {
        saveTexts({ ...DEFAULT_TEXTS, ...data.texts })
      }
      return {
        source: 'supabase',
        catalog: getCatalog(),
        categories: getCategories(),
        schedule: getSchedule(),
        dates: getDates(),
        texts: getTexts(),
      }
    }

    return {
      source: 'unconfigured',
      catalog: getCatalog(),
      categories: getCategories(),
      schedule: getSchedule(),
      dates: getDates(),
      texts: getTexts(),
    }
  } catch {
    return {
      source: 'local',
      catalog: getCatalog(),
      categories: getCategories(),
      schedule: getSchedule(),
      dates: getDates(),
      texts: getTexts(),
    }
  }
}

export async function saveRemoteData(
  payload: {
    catalog?: Doce[]
    categories?: Category[]
    schedule?: WorkDaySchedule[]
    dates?: AvailableDate[]
    texts?: Record<string, string>
  },
  adminToken?: string
): Promise<{ ok: boolean; source: 'supabase' | 'local' | 'error'; message: string }> {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(adminToken ? { 'x-admin-token': adminToken } : {}),
      },
      body: JSON.stringify(payload),
    })

    const data = await res.json().catch(() => ({}))
    if (res.status === 401) {
      return { ok: false, source: 'error', message: 'Token do painel inválido. Confira a senha configurada no Netlify.' }
    }
    if (!res.ok) {
      return { ok: false, source: 'error', message: data.error || `Erro ao sincronizar (HTTP ${res.status}).` }
    }
    if (data.source === 'unconfigured') {
      return { ok: true, source: 'local', message: 'Salvo neste navegador. Configure o Supabase no Netlify para sincronizar online.' }
    }
    return { ok: true, source: 'supabase', message: 'Sincronizado online com sucesso!' }
  } catch {
    return { ok: true, source: 'local', message: 'Salvo neste navegador (sem conexão com a API).' }
  }
}

function whatsappNumber(): string {
  const el = document.getElementById('wa-number')
  return el?.textContent?.trim() || '351911067110'
}

function waLink(productName: string): string {
  const number = whatsappNumber()
  const text = `Olá, Tete Cake's! Quero encomendar o ${productName}.`
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}

export interface WhatsAppOrderInput {
  productName: string
  mode: 'pronta-entrega' | 'encomenda'
  quantity: number
  dateLabel?: string
  customerName?: string
  notes?: string
  price?: string
}

export function buildOrderWhatsAppUrl(order: WhatsAppOrderInput): string {
  const number = whatsappNumber()
  const lines = [
    "Olá, Tete Cake's! Gostaria de fazer um pedido:",
    '',
    `• *Doce:* ${order.productName}`,
    `• *Tipo:* ${order.mode === 'pronta-entrega' ? 'Pronta entrega' : 'Sob encomenda'}`,
    `• *Quantidade:* ${order.quantity}`,
  ]
  if (order.price) lines.push(`• *Valor unitário:* ${order.price}`)
  if (order.dateLabel) lines.push(`• *Data desejada:* ${order.dateLabel}`)
  if (order.customerName) lines.push(`• *Nome:* ${order.customerName}`)
  if (order.notes) lines.push(`• *Observações:* ${order.notes}`)
  lines.push('', 'Aguardo a confirmação!')

  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function renderDoces(containerId = 'doces-grid') {
  const container = document.getElementById(containerId)
  if (!container) return

  const catalog = getCatalog().filter((d) => d.active !== false)
  const texts = getTexts()

  if (catalog.length === 0) {
    container.innerHTML = `<p class="text-center">${escapeHtml(texts.catalogEmpty)}</p>`
    return
  }

  const sorted = [...catalog].sort((a, b) => Number(b.prontaEntrega) - Number(a.prontaEntrega))
  const isAdmin = isInlineAdminUnlocked()

  const cardsHtml = sorted.map((doce) => {
    const hasStock = typeof doce.stock === 'number'
    const outOfStock = Boolean(doce.prontaEntrega && hasStock && doce.stock === 0)
    const stockText = hasStock
      ? outOfStock
        ? 'Esgotado hoje'
        : `${doce.stock} un. em estoque`
      : ''

    return `
    <article class="card" data-doce-id="${escapeHtml(doce.id)}">
      <div class="card-media">
        <img src="${escapeHtml(doce.image)}" alt="${escapeHtml(doce.name)}" loading="lazy" width="600" height="450" onerror="this.src='/imagens/logo.jpeg'" />
      </div>
      <div class="card-body">
        <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px;">
          <span class="badge">${escapeHtml(doce.category)}</span>
          ${doce.prontaEntrega && !outOfStock ? '<span class="badge" style="background: var(--rosa-morango); color: #fff;">Pronta entrega</span>' : ''}
          ${outOfStock ? '<span class="badge" style="background: var(--cacau-30); color: #fff;">Esgotado</span>' : ''}
        </div>
        <h3 class="card-title">${escapeHtml(doce.name)}</h3>
        <p>${escapeHtml(doce.description)}</p>
        ${doce.price ? `<p><strong>${escapeHtml(doce.price)}</strong></p>` : ''}
        <p><strong>${doce.prontaEntrega && !outOfStock ? 'Pronta entrega' : 'Sob encomenda'}</strong>${stockText ? ` · ${escapeHtml(stockText)}` : ''}</p>
        <div class="card-actions">
          <a href="/doce?id=${encodeURIComponent(doce.id)}" class="btn btn-secondary">Ver detalhes</a>
          <a href="${waLink(doce.name)}" class="btn btn-primary" target="_blank" rel="noreferrer">Encomendar</a>
        </div>
        ${isAdmin ? `
        <div style="display: flex; gap: 8px; margin-top: 10px; padding-top: 10px; border-top: 1px dashed rgba(90,58,40,0.2);">
          <button type="button" class="btn btn-secondary js-inline-edit-doce" data-id="${escapeHtml(doce.id)}" style="flex: 1; padding: 6px 10px; font-size: 0.85rem;">Editar</button>
          <button type="button" class="btn js-inline-delete-doce" data-id="${escapeHtml(doce.id)}" style="padding: 6px 10px; font-size: 0.85rem; background: var(--cacau-30); color: #fff;">Remover</button>
        </div>
        ` : ''}
      </div>
    </article>
  `
  }).join('')

  const addCardHtml = isAdmin
    ? `
    <button type="button" id="inline-add-doce-card" class="card" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 360px; border: 2px dashed rgba(214,93,122,0.65); background: rgba(255,248,240,0.7); cursor: pointer; gap: 10px; color: #3d2518; font-family: inherit;">
      <span style="width: 64px; height: 64px; border-radius: 999px; background: #d65d7a; color: #fff; font-size: 2.2rem; line-height: 60px; font-weight: 400; display: inline-flex; align-items: center; justify-content: center;">+</span>
      <strong style="font-size: 1.1rem;">Adicionar item</strong>
      <span style="font-size: 0.9rem; opacity: 0.75; text-align: center; padding: 0 16px;">Clique para incluir foto, tags, nome, preço e estoque</span>
    </button>
    `
    : ''

  container.innerHTML = cardsHtml + addCardHtml

  if (isAdmin) {
    window.dispatchEvent(new CustomEvent('tetecakes:doces-rendered'))
  }
}

export function renderDoceDetail(containerId = 'doce-detail') {
  const container = document.getElementById(containerId)
  if (!container) return

  const params = new URLSearchParams(window.location.search)
  const id = params.get('id')
  const catalog = getCatalog().filter((d) => d.active !== false)
  const doce = catalog.find((d) => d.id === id) || catalog[0]

  if (!doce) {
    container.innerHTML = '<p class="text-center">Doce não encontrado.</p>'
    return
  }

  document.title = `${doce.name} | Tete Cake's`

  const availableDates = getDates().filter((d) => d.active && (d.slots == null || d.slots > 0))
  const hasStock = typeof doce.stock === 'number'
  const canPronta = Boolean(doce.prontaEntrega && (!hasStock || (doce.stock ?? 0) > 0))

  const dateOptions = availableDates.length > 0
    ? [
        ...availableDates.map(
          (d) => `<option value="${escapeHtml(d.label || formatDateBR(d.date))}">${escapeHtml(d.label || formatDateBR(d.date))}${typeof d.slots === 'number' ? ` (${d.slots} vaga${d.slots === 1 ? '' : 's'})` : ''}</option>`
        ),
        '<option value="A combinar pelo WhatsApp">Outra data (a combinar)</option>'
      ].join('')
    : '<option value="A combinar pelo WhatsApp">A combinar pelo WhatsApp</option>'

  container.innerHTML = `
    <div class="product-layout">
      <div>
        <div class="product-gallery">
          <img src="${escapeHtml(doce.image)}" alt="${escapeHtml(doce.name)}" loading="eager" width="800" height="600" onerror="this.src='/imagens/logo.jpeg'" />
        </div>
      </div>
      <div class="product-meta">
        <p class="section-label">${escapeHtml(doce.category)}</p>
        <h1>${escapeHtml(doce.name)}</h1>
        ${doce.price ? `<p style="font-size: 1.25rem; font-weight: 700; margin-bottom: var(--space-2);">${escapeHtml(doce.price)}</p>` : ''}
        <p class="text-sub">${escapeHtml(doce.description)}</p>
        ${hasStock ? `<p><strong>Estoque atual:</strong> ${doce.stock} unidade(s)</p>` : ''}
        ${!doce.prontaEntrega && typeof doce.minNoticeDays === 'number' && doce.minNoticeDays > 0 ? `<p><strong>Prazo mínimo:</strong> ${doce.minNoticeDays} dia${doce.minNoticeDays === 1 ? '' : 's'} de antecedência</p>` : ''}
        ${doce.serves ? `<p><strong>Serve aproximadamente ${escapeHtml(doce.serves)}.</strong></p>` : ''}
        <ul class="meta-list">
          ${doce.ingredients ? `<li><strong>Ingredientes:</strong> ${escapeHtml(doce.ingredients)}</li>` : ''}
          ${doce.allergens ? `<li><strong>Alergênicos:</strong> ${escapeHtml(doce.allergens)}</li>` : ''}
          ${doce.conservation ? `<li><strong>Conservação:</strong> ${escapeHtml(doce.conservation)}</li>` : ''}
        </ul>

        <form id="wa-order-form" style="margin-top: var(--space-5); padding: var(--space-5); background: var(--leite-condensado); border-radius: var(--radius-lg); display: grid; gap: var(--space-3); border: 1px solid rgba(90,58,40,0.12);">
          <strong style="font-size: 1.05rem;">Fazer pedido pelo WhatsApp</strong>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3);">
            <label style="display: grid; gap: 4px; font-size: 0.9rem;">
              <span>Tipo</span>
              <select id="order-mode" style="padding: var(--space-2) var(--space-3); border: 1px solid rgba(90,58,40,0.22); border-radius: var(--radius); background: #fff;">
                ${canPronta ? '<option value="pronta-entrega">Pronta entrega</option>' : ''}
                <option value="encomenda">Sob encomenda</option>
              </select>
            </label>
            <label style="display: grid; gap: 4px; font-size: 0.9rem;">
              <span>Quantidade</span>
              <input id="order-qty" type="number" min="1" value="1" required style="padding: var(--space-2) var(--space-3); border: 1px solid rgba(90,58,40,0.22); border-radius: var(--radius); background: #fff;" />
            </label>
          </div>
          <label id="order-date-wrap" style="display: grid; gap: 4px; font-size: 0.9rem;">
            <span>Data desejada</span>
            <select id="order-date" style="padding: var(--space-2) var(--space-3); border: 1px solid rgba(90,58,40,0.22); border-radius: var(--radius); background: #fff;">
              ${dateOptions}
            </select>
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <span>Seu nome</span>
            <input id="order-name" type="text" placeholder="Ex.: Maria" style="padding: var(--space-2) var(--space-3); border: 1px solid rgba(90,58,40,0.22); border-radius: var(--radius); background: #fff;" />
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <span>Observações (opcional)</span>
            <textarea id="order-notes" rows="2" placeholder="Ex.: retirar às 15h, sem granulado..." style="padding: var(--space-2) var(--space-3); border: 1px solid rgba(90,58,40,0.22); border-radius: var(--radius); background: #fff;"></textarea>
          </label>
          <button type="submit" class="btn btn-whatsapp" style="width: 100%; justify-content: center;">Enviar pedido no WhatsApp</button>
        </form>

        <a href="/cardapio" class="btn btn-secondary" style="margin-top: var(--space-3);">Voltar para o cardápio</a>
      </div>
    </div>
  `

  const form = document.getElementById('wa-order-form') as HTMLFormElement | null
  const modeSelect = document.getElementById('order-mode') as HTMLSelectElement | null
  const dateWrap = document.getElementById('order-date-wrap') as HTMLElement | null

  const toggleDate = () => {
    if (!dateWrap || !modeSelect) return
    dateWrap.style.display = modeSelect.value === 'pronta-entrega' ? 'none' : 'grid'
  }
  modeSelect?.addEventListener('change', toggleDate)
  toggleDate()

  form?.addEventListener('submit', (e) => {
    e.preventDefault()
    const mode = (modeSelect?.value === 'pronta-entrega' ? 'pronta-entrega' : 'encomenda') as 'pronta-entrega' | 'encomenda'
    const qtyInput = document.getElementById('order-qty') as HTMLInputElement | null
    const dateInput = document.getElementById('order-date') as HTMLSelectElement | null
    const nameInput = document.getElementById('order-name') as HTMLInputElement | null
    const notesInput = document.getElementById('order-notes') as HTMLTextAreaElement | null

    const quantity = Math.max(1, parseInt(qtyInput?.value || '1', 10) || 1)
    const url = buildOrderWhatsAppUrl({
      productName: doce.name,
      mode,
      quantity,
      dateLabel: mode === 'pronta-entrega' ? 'Hoje (pronta entrega)' : dateInput?.value,
      customerName: nameInput?.value.trim(),
      notes: notesInput?.value.trim(),
      price: doce.price,
    })
    window.open(url, '_blank', 'noopener,noreferrer')
  })
}

export function applyTextOverrides() {
  const texts = getTexts()
  document.querySelectorAll<HTMLElement>('[data-text-key]').forEach((el) => {
    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) return
    const key = el.dataset.textKey
    if (key && texts[key]) {
      el.textContent = texts[key]
    }
  })
}
