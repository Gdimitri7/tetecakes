import {
  getCatalog,
  saveCatalog,
  getTexts,
  saveTexts,
  Doce,
  DEFAULT_CATALOG,
  DEFAULT_TEXTS
} from './catalog'

let editingId: string | null = null

function qs<T extends HTMLElement>(sel: string) {
  return document.querySelector<T>(sel)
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

    return `
    <div class="admin-card" data-id="${doce.id}">
      <img src="${doce.image}" alt="" width="80" height="60" onerror="this.style.display='none'" />
      <div class="admin-card-info">
        <strong>${doce.name}</strong>
        <span>${doce.category}</span>
        <div style="display: flex; gap: var(--space-2); margin-top: var(--space-1);">${statusBadges.join('')}</div>
      </div>
      <div class="admin-card-actions">
        <button data-action="edit" data-id="${doce.id}">Editar</button>
        <button data-action="delete" data-id="${doce.id}">Remover</button>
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

  let next: Doce[]
  if (editingId) {
    next = catalog.map((d) => (d.id === editingId ? doce : d))
  } else {
    next = [...catalog, doce]
  }

  saveCatalog(next)
  saveCurrentTexts()
  resetForm()
  renderCatalog()
  refreshPreview()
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
      if (data.texts) saveTexts(data.texts)
      resetForm()
      renderCatalog()
      renderTexts()
      refreshPreview()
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
  saveTexts(DEFAULT_TEXTS)
  resetForm()
  renderCatalog()
  renderTexts()
  refreshPreview()
}

document.addEventListener('DOMContentLoaded', () => {
  renderCatalog()
  renderTexts()

  qs<HTMLFormElement>('#doce-form')?.addEventListener('submit', saveDoce)
  qs<HTMLButtonElement>('#admin-save-texts')?.addEventListener('click', () => {
    saveCurrentTexts()
    refreshPreview()
    alert('Textos salvos.')
  })
  qs<HTMLButtonElement>('#admin-export')?.addEventListener('click', exportData)
  qs<HTMLInputElement>('#admin-import-file')?.addEventListener('change', (e) => {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (file) importData(file)
  })
  qs<HTMLButtonElement>('#admin-reset')?.addEventListener('click', resetToDefaults)
})
