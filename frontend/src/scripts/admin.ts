import {
  getCatalog,
  saveCatalog,
  getDates,
  saveDates,
  getSchedule,
  saveSchedule,
  dayHours,
  totalWeeklyHours,
  formatHours,
  summarizeSchedule,
  getTexts,
  saveTexts,
  getAdminToken,
  saveAdminToken,
  loadRemoteData,
  saveRemoteData,
  formatDateBR,
  Doce,
  AvailableDate,
  WorkDaySchedule,
  DEFAULT_CATALOG,
  DEFAULT_DATES,
  DEFAULT_TEXTS
} from './catalog'

let editingId: string | null = null

function qs<T extends HTMLElement>(sel: string) {
  return document.querySelector<T>(sel)
}

function setStatus(message: string, color = 'inherit') {
  const el = qs<HTMLElement>('#admin-sync-status')
  if (!el) return
  el.textContent = message
  el.style.color = color
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

async function syncAll() {
  const token = qs<HTMLInputElement>('#admin-token-input')?.value.trim() || getAdminToken()
  if (token) saveAdminToken(token)
  setStatus('Sincronizando...', '#8a6d3b')
  const res = await saveRemoteData(
    {
      catalog: getCatalog(),
      dates: getDates(),
      texts: getTexts(),
    },
    token
  )
  if (!res.ok) setStatus(res.message, '#b91c1c')
  else if (res.source === 'supabase') setStatus(res.message, '#15803d')
  else setStatus(res.message, '#5a3a28')
}

function renderCatalog() {
  const catalog = getCatalog()
  const list = qs<HTMLDivElement>('#admin-catalog-list')
  if (!list) return

  list.innerHTML = catalog.map((doce) => {
    const statusBadges = []
    if (doce.active === false) statusBadges.push('<span class="badge" style="background: var(--cacau-30);">Desativado</span>')
    else statusBadges.push('<span class="badge" style="background: #25D366; color: #fff;">Ativo</span>')
    if (doce.prontaEntrega) statusBadges.push('<span class="badge" style="background: var(--rosa-morango); color: #fff;">Pronta entrega</span>')
    if (typeof doce.stock === 'number') statusBadges.push(`<span class="badge">Estoque: ${doce.stock}</span>`)

    return `
    <div class="admin-card" data-id="${escapeHtml(doce.id)}">
      <img src="${escapeHtml(doce.image)}" alt="" width="80" height="60" onerror="this.style.display='none'" />
      <div class="admin-card-info">
        <strong>${escapeHtml(doce.name)}</strong>
        <span>${escapeHtml(doce.category)}${doce.price ? ` · ${escapeHtml(doce.price)}` : ''}</span>
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-1);">${statusBadges.join('')}</div>
      </div>
      <div class="admin-card-actions">
        <button data-action="edit" data-id="${escapeHtml(doce.id)}">Editar</button>
        <button data-action="delete" data-id="${escapeHtml(doce.id)}">Remover</button>
      </div>
    </div>
  `
  }).join('')

  list.querySelectorAll('button[data-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget as HTMLButtonElement
      const id = target.dataset.id
      if (!id) return
      if (target.dataset.action === 'delete') deleteDoce(id)
      if (target.dataset.action === 'edit') startEdit(id)
    })
  })
}

function updateScheduleSummary(schedule: WorkDaySchedule[]) {
  const totalEl = qs<HTMLElement>('#weekly-hours-total')
  const summaryEl = qs<HTMLElement>('#weekly-hours-summary')
  const total = totalWeeklyHours(schedule)
  if (totalEl) totalEl.textContent = formatHours(total)
  if (summaryEl) summaryEl.textContent = summarizeSchedule(schedule)
}

function renderSchedule() {
  const schedule = getSchedule()
  const list = qs<HTMLDivElement>('#admin-schedule-list')
  if (!list) return

  list.innerHTML = schedule.map((d, idx) => {
    const hrs = dayHours(d)
    return `
    <div style="display: grid; grid-template-columns: minmax(140px, 1.3fr) auto auto auto minmax(64px, auto); align-items: center; gap: 10px; padding: 8px 10px; border-radius: var(--radius); background: ${d.open ? 'rgba(37, 211, 102, 0.08)' : 'rgba(90, 58, 40, 0.05)'};">
      <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: 600;">
        <input type="checkbox" data-sched-open="${idx}" ${d.open ? 'checked' : ''} />
        <span>${escapeHtml(d.day)}</span>
      </label>
      <input type="time" data-sched-start="${idx}" value="${escapeHtml(d.start)}" ${d.open ? '' : 'disabled'} style="padding: 6px 8px; border: 1px solid rgba(90,58,40,0.2); border-radius: var(--radius);" />
      <span style="font-size: 0.9rem; color: var(--cacau-30);">até</span>
      <input type="time" data-sched-end="${idx}" value="${escapeHtml(d.end)}" ${d.open ? '' : 'disabled'} style="padding: 6px 8px; border: 1px solid rgba(90,58,40,0.2); border-radius: var(--radius);" />
      <strong data-sched-hrs="${idx}" style="text-align: right; font-size: 0.9rem; color: ${d.open ? '#15803d' : 'var(--cacau-30)'};">${d.open ? formatHours(hrs) : 'Folga'}</strong>
    </div>
  `
  }).join('')

  updateScheduleSummary(schedule)

  const readAndSaveLive = () => {
    const next = getSchedule()
    next.forEach((d, idx) => {
      const openEl = list.querySelector<HTMLInputElement>(`[data-sched-open="${idx}"]`)
      const startEl = list.querySelector<HTMLInputElement>(`[data-sched-start="${idx}"]`)
      const endEl = list.querySelector<HTMLInputElement>(`[data-sched-end="${idx}"]`)
      d.open = Boolean(openEl?.checked)
      if (startEl) {
        d.start = startEl.value || d.start
        startEl.disabled = !d.open
      }
      if (endEl) {
        d.end = endEl.value || d.end
        endEl.disabled = !d.open
      }
      const hrsEl = list.querySelector<HTMLElement>(`[data-sched-hrs="${idx}"]`)
      if (hrsEl) {
        hrsEl.textContent = d.open ? formatHours(dayHours(d)) : 'Folga'
        hrsEl.style.color = d.open ? '#15803d' : 'var(--cacau-30)'
      }
    })
    saveSchedule(next)
    updateScheduleSummary(next)
  }

  list.querySelectorAll('input').forEach((inp) => {
    inp.addEventListener('change', readAndSaveLive)
  })
}

function repeatMondaySchedule() {
  const schedule = getSchedule()
  const ref = schedule[0]
  if (!ref) return
  const next = schedule.map((d, i) => (i > 0 && d.open ? { ...d, start: ref.start, end: ref.end } : d))
  saveSchedule(next)
  renderSchedule()
}

function toggleAllDaysSchedule() {
  const schedule = getSchedule()
  const allOpen = schedule.every((d) => d.open)
  const ref = schedule[0]
  const next = schedule.map((d) => ({
    ...d,
    open: !allOpen,
    start: !allOpen ? (ref?.start || d.start) : d.start,
    end: !allOpen ? (ref?.end || d.end) : d.end,
  }))
  saveSchedule(next)
  renderSchedule()
}

function saveScheduleAndSync() {
  const schedule = getSchedule()
  const summary = summarizeSchedule(schedule)
  const texts = getTexts()
  texts.horario = summary
  saveTexts(texts)
  renderTexts()
  refreshPreview()
  syncAll()
}

function renderDates() {
  const dates = [...getDates()].sort((a, b) => a.date.localeCompare(b.date))
  const list = qs<HTMLDivElement>('#admin-dates-list')
  if (!list) return

  if (dates.length === 0) {
    list.innerHTML = '<p style="color: var(--cacau-30); font-size: 0.95rem;">Nenhuma data cadastrada ainda. Adicione acima para exibir no pedido e no bot.</p>'
    return
  }

  list.innerHTML = dates.map((d) => `
    <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3); padding: var(--space-3); border: 1px solid rgba(90,58,40,0.14); border-radius: var(--radius); background: #fff;">
      <div>
        <strong>${escapeHtml(d.label || formatDateBR(d.date))}</strong>
        <span style="margin-left: 8px; color: var(--cacau-30); font-size: 0.9rem;">${escapeHtml(formatDateBR(d.date))} · ${d.slots} vaga(s)</span>
        ${d.active ? '<span class="badge" style="margin-left: 8px; background: #25D366; color: #fff;">Aberta</span>' : '<span class="badge" style="margin-left: 8px; background: var(--cacau-30);">Pausada</span>'}
      </div>
      <div style="display: flex; gap: var(--space-2);">
        <button type="button" class="btn btn-secondary" data-date-action="toggle" data-date="${escapeHtml(d.date)}" style="padding: 6px 12px; font-size: 0.85rem;">${d.active ? 'Pausar' : 'Reabrir'}</button>
        <button type="button" class="btn" data-date-action="delete" data-date="${escapeHtml(d.date)}" style="padding: 6px 12px; font-size: 0.85rem; background: var(--cacau-30); color: #fff;">Remover</button>
      </div>
    </div>
  `).join('')

  list.querySelectorAll('button[data-date-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget as HTMLButtonElement
      const dateVal = target.dataset.date
      if (!dateVal) return
      const current = getDates()
      if (target.dataset.dateAction === 'delete') {
        saveDates(current.filter((item) => item.date !== dateVal))
      } else if (target.dataset.dateAction === 'toggle') {
        saveDates(current.map((item) => (item.date === dateVal ? { ...item, active: !item.active } : item)))
      }
      renderDates()
      refreshPreview()
      syncAll()
    })
  })
}

function addDate(e: Event) {
  e.preventDefault()
  const dateVal = qs<HTMLInputElement>('#date-input')?.value.trim()
  if (!dateVal) return
  const labelVal = qs<HTMLInputElement>('#date-label')?.value.trim()
  const slotsVal = Math.max(0, parseInt(qs<HTMLInputElement>('#date-slots')?.value || '0', 10) || 0)

  const newItem: AvailableDate = {
    date: dateVal,
    label: labelVal || formatDateBR(dateVal),
    slots: slotsVal,
    active: true,
  }

  const current = getDates().filter((d) => d.date !== dateVal)
  saveDates([...current, newItem])
  qs<HTMLFormElement>('#date-form')?.reset()
  renderDates()
  refreshPreview()
  syncAll()
}

const TEXT_LABELS: Record<string, { label: string; help: string; rows: number }> = {
  horario: { label: 'Horário de atendimento', help: 'Exibe na página de contato.', rows: 2 },
  entrega: { label: 'Entrega', help: 'Informe onde e como entrega.', rows: 2 },
  pagamento: { label: 'Pagamento', help: 'Formas de pagamento aceitas.', rows: 2 },
  cancelamento: { label: 'Cancelamento / alterações', help: 'Prazos e regras para mudar pedidos.', rows: 2 },
  docesIntro: { label: 'Introdução do catálogo', help: 'Texto logo abaixo do título em /doces.', rows: 3 },
  catalogEmpty: { label: 'Catálogo vazio', help: 'Mensagem quando não houver doces.', rows: 2 }
}

function renderTexts() {
  const texts = getTexts()
  const container = qs<HTMLDivElement>('#admin-texts-list')
  if (!container) return

  container.innerHTML = ''
  Object.keys(DEFAULT_TEXTS).forEach((key) => {
    const meta = TEXT_LABELS[key] ?? { label: key, help: '', rows: 2 }
    const label = document.createElement('label')
    label.className = 'admin-field'

    const title = document.createElement('span')
    title.textContent = meta.label

    if (meta.help) {
      const small = document.createElement('small')
      small.textContent = meta.help
      title.appendChild(small)
    }

    const textarea = document.createElement('textarea')
    textarea.dataset.textKey = key
    textarea.rows = meta.rows
    textarea.value = texts[key] ?? DEFAULT_TEXTS[key]

    label.appendChild(title)
    label.appendChild(textarea)
    container.appendChild(label)
  })
}

function generateId(name: string) {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `${base}-${Math.random().toString(36).slice(2, 6)}`
}

function normalizeImage(path: string) {
  const p = path.trim()
  if (!p) return '/imagens/logo.jpeg'
  if (p.startsWith('http') || p.startsWith('/')) return p
  return `/imagens/${p}`
}

function getFormData(): Doce {
  const name = (qs<HTMLInputElement>('#doce-name')?.value ?? '').trim()
  const category = (qs<HTMLInputElement>('#doce-category')?.value ?? '').trim() || 'Doce'
  const price = (qs<HTMLInputElement>('#doce-price')?.value ?? '').trim()
  const stockRaw = (qs<HTMLInputElement>('#doce-stock')?.value ?? '').trim()
  const stock = stockRaw !== '' ? Math.max(0, parseInt(stockRaw, 10) || 0) : undefined
  const description = (qs<HTMLTextAreaElement>('#doce-desc')?.value ?? '').trim()
  const image = normalizeImage(qs<HTMLInputElement>('#doce-image')?.value ?? '')
  const serves = (qs<HTMLInputElement>('#doce-serves')?.value ?? '').trim()
  const ingredients = (qs<HTMLTextAreaElement>('#doce-ingredients')?.value ?? '').trim()
  const allergens = (qs<HTMLTextAreaElement>('#doce-allergens')?.value ?? '').trim()
  const conservation = (qs<HTMLTextAreaElement>('#doce-conservation')?.value ?? '').trim()
  const active = qs<HTMLInputElement>('#doce-active')?.checked ?? true
  const prontaEntrega = qs<HTMLInputElement>('#doce-pronta-entrega')?.checked ?? false

  return {
    id: editingId ?? generateId(name),
    name: name || 'Novo doce',
    category,
    price,
    stock,
    description,
    image,
    serves,
    ingredients,
    allergens,
    conservation,
    active,
    prontaEntrega
  }
}

function startEdit(id: string) {
  const catalog = getCatalog()
  const doce = catalog.find((d) => d.id === id)
  if (!doce) return
  editingId = id

  const nameIn = qs<HTMLInputElement>('#doce-name')
  if (nameIn) nameIn.value = doce.name
  const catIn = qs<HTMLInputElement>('#doce-category')
  if (catIn) catIn.value = doce.category
  const priceIn = qs<HTMLInputElement>('#doce-price')
  if (priceIn) priceIn.value = doce.price ?? ''
  const stockIn = qs<HTMLInputElement>('#doce-stock')
  if (stockIn) stockIn.value = typeof doce.stock === 'number' ? String(doce.stock) : ''
  const descIn = qs<HTMLTextAreaElement>('#doce-desc')
  if (descIn) descIn.value = doce.description
  const imgIn = qs<HTMLInputElement>('#doce-image')
  if (imgIn) imgIn.value = doce.image
  const servesIn = qs<HTMLInputElement>('#doce-serves')
  if (servesIn) servesIn.value = doce.serves ?? ''
  const ingIn = qs<HTMLTextAreaElement>('#doce-ingredients')
  if (ingIn) ingIn.value = doce.ingredients ?? ''
  const algIn = qs<HTMLTextAreaElement>('#doce-allergens')
  if (algIn) algIn.value = doce.allergens ?? ''
  const consIn = qs<HTMLTextAreaElement>('#doce-conservation')
  if (consIn) consIn.value = doce.conservation ?? ''
  const activeIn = qs<HTMLInputElement>('#doce-active')
  if (activeIn) activeIn.checked = doce.active !== false
  const prontaIn = qs<HTMLInputElement>('#doce-pronta-entrega')
  if (prontaIn) prontaIn.checked = !!doce.prontaEntrega

  const submitBtn = qs<HTMLButtonElement>('#doce-submit')
  if (submitBtn) submitBtn.textContent = 'Atualizar doce'
}

function deleteDoce(id: string) {
  if (!confirm('Tem certeza que deseja remover este doce?')) return
  const catalog = getCatalog().filter((d) => d.id !== id)
  saveCatalog(catalog)
  resetForm()
  renderCatalog()
  refreshPreview()
  syncAll()
}

function resetForm() {
  editingId = null
  qs<HTMLFormElement>('#doce-form')?.reset()
  const submitBtn = qs<HTMLButtonElement>('#doce-submit')
  if (submitBtn) submitBtn.textContent = 'Adicionar doce'
}

function refreshPreview() {
  const frame = qs<HTMLIFrameElement>('#admin-preview')
  if (frame) frame.src = frame.src
}

function saveDoce(e: Event) {
  e.preventDefault()
  const catalog = getCatalog()
  const doce = getFormData()

  const next = editingId
    ? catalog.map((d) => (d.id === editingId ? doce : d))
    : [...catalog, doce]

  saveCatalog(next)
  saveCurrentTexts()
  resetForm()
  renderCatalog()
  refreshPreview()
  syncAll()
}

function saveCurrentTexts() {
  const inputs = document.querySelectorAll<HTMLTextAreaElement>('#admin-texts-list textarea[data-text-key]')
  const texts = getTexts()
  inputs.forEach((ta) => {
    const key = ta.dataset.textKey
    if (key) texts[key] = ta.value
  })
  saveTexts(texts)
}

function exportData() {
  const data = {
    catalog: getCatalog(),
    dates: getDates(),
    texts: getTexts(),
    exportedAt: new Date().toISOString()
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'tetecakes-data.json'
  a.click()
  URL.revokeObjectURL(a.href)
}

function importData(file: File) {
  const reader = new FileReader()
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result))
      if (Array.isArray(data.catalog)) saveCatalog(data.catalog)
      if (Array.isArray(data.dates)) saveDates(data.dates)
      if (data.texts) saveTexts(data.texts)
      resetForm()
      renderCatalog()
      renderDates()
      renderTexts()
      refreshPreview()
      syncAll()
      alert('Dados importados com sucesso!')
    } catch {
      alert('Arquivo inválido. Escolha um JSON exportado deste painel.')
    }
  }
  reader.readAsText(file)
}

function resetToDefaults() {
  if (!confirm('Isso vai apagar os dados salvos no navegador e voltar aos padrões. Continuar?')) return
  saveCatalog(DEFAULT_CATALOG)
  saveDates(DEFAULT_DATES)
  saveTexts(DEFAULT_TEXTS)
  resetForm()
  renderCatalog()
  renderSchedule()
  renderDates()
  renderTexts()
  refreshPreview()
  syncAll()
}

function formatBRLMask(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''
  const cents = parseInt(digits, 10)
  if (!Number.isFinite(cents)) return ''
  return (cents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

document.addEventListener('DOMContentLoaded', () => {
  const priceInput = qs<HTMLInputElement>('#doce-price')
  priceInput?.addEventListener('input', () => {
    priceInput.value = formatBRLMask(priceInput.value)
  })
  const tokenInput = qs<HTMLInputElement>('#admin-token-input')
  if (tokenInput) tokenInput.value = getAdminToken()

  renderCatalog()
  renderSchedule()
  renderDates()
  renderTexts()

  loadRemoteData().then((res) => {
    if (res.source === 'supabase') {
      renderCatalog()
      renderDates()
      renderTexts()
      setStatus('Conectado ao Supabase (dados sincronizados online).', '#15803d')
    } else if (res.source === 'unconfigured') {
      setStatus('Modo local: configure as variáveis do Supabase no Netlify para sincronizar online.', '#5a3a28')
    } else {
      setStatus('Modo local (sem conexão com /.netlify/functions/catalog).', '#5a3a28')
    }
  })

  qs<HTMLFormElement>('#doce-form')?.addEventListener('submit', saveDoce)
  qs<HTMLFormElement>('#date-form')?.addEventListener('submit', addDate)
  qs<HTMLButtonElement>('#schedule-repeat-all')?.addEventListener('click', repeatMondaySchedule)
  qs<HTMLButtonElement>('#schedule-toggle-all')?.addEventListener('click', toggleAllDaysSchedule)
  qs<HTMLButtonElement>('#schedule-save')?.addEventListener('click', saveScheduleAndSync)
  qs<HTMLButtonElement>('#admin-sync-now')?.addEventListener('click', syncAll)
  qs<HTMLButtonElement>('#admin-save-texts')?.addEventListener('click', () => {
    saveCurrentTexts()
    refreshPreview()
    syncAll()
  })
  qs<HTMLButtonElement>('#admin-export')?.addEventListener('click', exportData)
  qs<HTMLInputElement>('#admin-import-file')?.addEventListener('change', (e) => {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (file) importData(file)
  })
  qs<HTMLButtonElement>('#admin-reset')?.addEventListener('click', resetToDefaults)
})
