import {
  Category,
  Doce,
  getCategories,
  saveCategories,
  getCatalog,
  saveCatalog,
  isInlineAdminUnlocked,
  loadRemoteData,
  saveRemoteData,
  getAdminToken,
} from './catalog'
import { addToCart, renderCartButton } from './cart'

let selectedCategoryId: string = 'all'
let searchQuery: string = ''
let onlyProntaFilter: boolean = false
let adminViewMode: 'table' | 'grid' = 'table'
let adminStatusTab: 'all' | 'active' | 'inactive' | 'pronta' = 'all'

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function slugId(name: string, fallback = 'cat'): string {
  const base = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${base || fallback}-${Math.random().toString(36).slice(2, 5)}`
}

function normalizeImage(path: string): string {
  const p = path.trim()
  if (!p) return '/imagens/logo.jpeg'
  if (p.startsWith('http') || p.startsWith('/') || p.startsWith('data:image/')) return p
  return `/imagens/${p}`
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

function readImageAsCompressedDataUrl(file: File, maxWidth = 900, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Erro ao ler imagem.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Imagem inválida.'))
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(img.width * scale))
        canvas.height = Math.max(1, Math.round(img.height * scale))
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(String(reader.result))
          return
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

function whatsappNumber(): string {
  return document.getElementById('wa-number')?.textContent?.trim() || '351911067110'
}

function waLink(productName: string): string {
  const text = `Olá, Tete Cake's! Gostaria de encomendar: ${productName}.`
  return `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(text)}`
}

function itemCategoryId(item: Doce, categories: Category[]): string {
  if (item.categoryId) return item.categoryId
  const match = categories.find((c) => c.name.toLowerCase() === (item.category || '').toLowerCase())
  return match?.id || categories[0]?.id || 'doces'
}

function showStatusToast(message: string) {
  let toast = document.getElementById('comidas-toast')
  if (!toast) {
    toast = document.createElement('div')
    toast.id = 'comidas-toast'
    toast.style.cssText = 'position:fixed;top:84px;right:20px;z-index:10001;background:#3d2518;color:#fff8f0;padding:10px 16px;border-radius:12px;font-weight:600;box-shadow:0 10px 24px rgba(0,0,0,0.22);transition:opacity 0.2s;'
    document.body.appendChild(toast)
  }
  toast.textContent = message
  toast.style.opacity = '1'
  window.setTimeout(() => {
    if (toast) toast.style.opacity = '0'
  }, 2400)
}

function ensureModalStyles() {
  if (document.getElementById('comidas-modal-styles')) return
  const style = document.createElement('style')
  style.id = 'comidas-modal-styles'
  style.textContent = `
    .cm-overlay {
      position: fixed;
      inset: 0;
      z-index: 10000;
      background: rgba(30, 18, 12, 0.65);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .cm-box {
      width: 100%;
      max-width: 500px;
      max-height: 90vh;
      overflow-y: auto;
      background: #fff8f0;
      color: #3d2518;
      border-radius: 18px;
      padding: 24px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
      display: grid;
      gap: 12px;
    }
    .cm-box input,
    .cm-box textarea,
    .cm-box select {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid rgba(90, 58, 40, 0.24);
      font-family: inherit;
      font-size: 0.96rem;
      background: #fff;
    }
    .cm-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border-radius: 999px;
      border: 1.5px solid rgba(90, 58, 40, 0.2);
      background: #fff;
      color: #3d2518;
      font-weight: 600;
      font-size: 0.96rem;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .cm-chip:hover {
      border-color: #d65d7a;
    }
    .cm-chip.active {
      background: #3d2518;
      color: #fff8f0;
      border-color: #3d2518;
    }
    .cm-chip.hidden-cat {
      opacity: 0.65;
      border-style: dashed;
    }
    .cm-chip-add {
      background: rgba(214, 93, 122, 0.12);
      color: #9e2f4b;
      border: 1.5px dashed #d65d7a;
    }
  `
  document.head.appendChild(style)
}

function openCategoryModal(existing?: Category) {
  ensureModalStyles()
  const overlay = document.createElement('div')
  overlay.className = 'cm-overlay'
  overlay.innerHTML = `
    <div class="cm-box" role="dialog" aria-modal="true" aria-label="${existing ? 'Editar categoria' : 'Nova categoria'}">
      <h2 style="margin: 0; font-size: 1.25rem;">${existing ? 'Editar categoria' : 'Criar nova categoria'}</h2>
      <p style="margin: 0; font-size: 0.9rem; opacity: 0.78;">Exemplos: Doces, Salgados, Prato feito, Bebidas, Kits...</p>
      <form id="cm-cat-form" style="display: grid; gap: 12px;">
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Nome da categoria</strong>
          <input type="text" id="cmc-name" required value="${escapeHtml(existing?.name || '')}" placeholder="Ex.: Salgados" />
        </label>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Descrição curta (opcional)</strong>
          <textarea id="cmc-desc" rows="2" placeholder="Ex.: Salgados artesanais para festas e lanches.">${escapeHtml(existing?.description || '')}</textarea>
        </label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 0.92rem;">
          <input type="checkbox" id="cmc-visible" ${existing?.visible !== false ? 'checked' : ''} style="width: auto;" />
          <span>Visível no site para os clientes</span>
        </label>
        <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 4px;">
          <button type="button" id="cmc-cancel" class="btn btn-secondary" style="padding: 8px 14px;">Cancelar</button>
          <button type="submit" class="btn btn-primary" style="padding: 8px 16px;">${existing ? 'Salvar categoria' : 'Criar categoria'}</button>
        </div>
      </form>
    </div>
  `
  document.body.appendChild(overlay)
  overlay.querySelector('#cmc-cancel')?.addEventListener('click', () => overlay.remove())
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove()
  })
  overlay.querySelector('#cm-cat-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = (overlay.querySelector<HTMLInputElement>('#cmc-name')?.value || '').trim()
    const description = (overlay.querySelector<HTMLTextAreaElement>('#cmc-desc')?.value || '').trim()
    const visible = Boolean(overlay.querySelector<HTMLInputElement>('#cmc-visible')?.checked)
    if (!name) return

    const categories = getCategories()
    if (existing) {
      saveCategories(categories.map((c) => (c.id === existing.id ? { ...c, name, description, visible } : c)))
      showStatusToast('Categoria atualizada!')
    } else {
      const id = slugId(name, 'cat')
      saveCategories([...categories, { id, name, description, visible }])
      selectedCategoryId = id
      showStatusToast(`Categoria "${name}" criada!`)
    }
    overlay.remove()
    renderComidas()
  })
}

function openItemModal(existing?: Doce, presetCategoryId?: string) {
  ensureModalStyles()
  const categories = getCategories()
  const activeCatId = existing
    ? itemCategoryId(existing, categories)
    : presetCategoryId && presetCategoryId !== 'all'
      ? presetCategoryId
      : categories[0]?.id || 'doces'

  const overlay = document.createElement('div')
  overlay.className = 'cm-overlay'
  overlay.innerHTML = `
    <div class="cm-box" role="dialog" aria-modal="true" aria-label="${existing ? 'Editar item' : 'Adicionar item'}">
      <h2 style="margin: 0; font-size: 1.25rem;">${existing ? 'Editar item' : 'Adicionar novo item'}</h2>
      <form id="cm-item-form" style="display: grid; gap: 10px;">
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Categoria</strong>
          <select id="cmi-cat">
            ${categories.map((c) => `<option value="${escapeHtml(c.id)}" ${c.id === activeCatId ? 'selected' : ''}>${escapeHtml(c.name)}${c.visible ? '' : ' (Oculta)'}</option>`).join('')}
          </select>
        </label>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Nome / Título</strong>
          <input type="text" id="cmi-name" required value="${escapeHtml(existing?.name || '')}" placeholder="Ex.: Coxinha de Frango" />
        </label>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Descrição</strong>
          <textarea id="cmi-desc" rows="3" placeholder="Descreva o sabor, recheio ou tamanho...">${escapeHtml(existing?.description || '')}</textarea>
        </label>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Preço (R$)</strong>
            <input type="text" id="cmi-price" inputmode="numeric" value="${existing?.price && existing.price !== 'Sob consulta' ? escapeHtml(existing.price) : ''}" placeholder="R$ 0,00" />
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Quantidade disponível</strong>
            <input type="number" id="cmi-stock" min="0" value="${typeof existing?.stock === 'number' ? existing.stock : ''}" placeholder="Ex.: 10" />
          </label>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: -2px;">
          <label style="display: flex; align-items: center; gap: 6px; font-size: 0.9rem; cursor: pointer;">
            <input type="checkbox" id="cmi-price-consult" ${existing?.price === 'Sob consulta' ? 'checked' : ''} style="width: auto;" />
            <span><strong>Valor sob consulta</strong></span>
          </label>
          <label style="display: flex; align-items: center; gap: 6px; font-size: 0.9rem; cursor: pointer;">
            <input type="checkbox" id="cmi-only-order" ${existing && typeof existing.stock !== 'number' && !existing.prontaEntrega ? 'checked' : ''} style="width: auto;" />
            <span><strong>Apenas sob encomenda</strong></span>
          </label>
        </div>
        <div style="display: grid; gap: 6px; font-size: 0.9rem;">
          <strong>Foto</strong>
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <img id="cmi-preview" src="${normalizeImage(existing?.image || '')}" alt="Prévia" style="width: 72px; height: 54px; object-fit: cover; border-radius: 8px; border: 1px solid rgba(90,58,40,0.2); background: #fff;" />
            <label style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 10px; background: #3d2518; color: #fff; font-weight: 600; font-size: 0.85rem; cursor: pointer;">
              Escolher ficheiro do computador
              <input type="file" id="cmi-file" accept="image/*" style="display: none;" />
            </label>
          </div>
          <input type="text" id="cmi-image" value="${escapeHtml(existing?.image && !existing.image.startsWith('data:') ? existing.image : '')}" placeholder="Ou cole um link/caminho (opcional)" />
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Serve quantas pessoas (opcional)</strong>
            <input type="text" id="cmi-serves" value="${escapeHtml(existing?.serves || '')}" placeholder="Ex.: 4 a 6 pessoas" />
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Prazo mínimo (dias)</strong>
            <input type="number" id="cmi-notice" min="0" value="${typeof existing?.minNoticeDays === 'number' ? existing.minNoticeDays : ''}" placeholder="Ex.: 2 dias" />
          </label>
        </div>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 0.92rem; cursor: pointer;">
          <input type="checkbox" id="cmi-pronta" ${existing?.prontaEntrega ? 'checked' : ''} style="width: auto;" />
          <span>Disponível para <strong>entrega / pronta entrega</strong></span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 0.92rem; cursor: pointer;">
          <input type="checkbox" id="cmi-active" ${existing?.active !== false ? 'checked' : ''} style="width: auto;" />
          <span><strong>Visível no site</strong> para os clientes</span>
        </label>
        <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 4px;">
          <button type="button" id="cmi-cancel" class="btn btn-secondary" style="padding: 8px 14px;">Cancelar</button>
          <button type="submit" class="btn btn-whatsapp" style="padding: 8px 16px;">${existing ? 'Salvar item' : 'Adicionar item'}</button>
        </div>
      </form>
    </div>
  `
  document.body.appendChild(overlay)

  const priceInput = overlay.querySelector<HTMLInputElement>('#cmi-price')
  const priceConsultCheck = overlay.querySelector<HTMLInputElement>('#cmi-price-consult')
  if (priceInput) {
    if (priceInput.value) priceInput.value = formatBRLMask(priceInput.value)
    priceInput.addEventListener('input', () => {
      priceInput.value = formatBRLMask(priceInput.value)
    })
  }
  const syncPriceConsult = () => {
    const isConsult = Boolean(priceConsultCheck?.checked)
    if (priceInput) {
      priceInput.disabled = isConsult
      if (isConsult) priceInput.value = ''
    }
  }
  priceConsultCheck?.addEventListener('change', syncPriceConsult)
  syncPriceConsult()

  const stockInput = overlay.querySelector<HTMLInputElement>('#cmi-stock')
  const noticeInput = overlay.querySelector<HTMLInputElement>('#cmi-notice')
  const onlyOrderCheck = overlay.querySelector<HTMLInputElement>('#cmi-only-order')
  const prontaCheck = overlay.querySelector<HTMLInputElement>('#cmi-pronta')

  const syncNotice = () => {
    const isPronta = Boolean(prontaCheck?.checked)
    if (noticeInput) {
      noticeInput.disabled = isPronta
      if (isPronta) noticeInput.value = ''
    }
  }

  const syncOnlyOrder = () => {
    const onlyOrder = Boolean(onlyOrderCheck?.checked)
    if (stockInput) {
      stockInput.disabled = onlyOrder
      if (onlyOrder) stockInput.value = ''
    }
    if (onlyOrder && prontaCheck) {
      prontaCheck.checked = false
    }
    syncNotice()
  }
  onlyOrderCheck?.addEventListener('change', syncOnlyOrder)
  prontaCheck?.addEventListener('change', () => {
    if (prontaCheck.checked && onlyOrderCheck) {
      onlyOrderCheck.checked = false
      if (stockInput) stockInput.disabled = false
    }
    syncNotice()
  })
  syncOnlyOrder()

  let selectedDataUrl: string | null = existing?.image?.startsWith('data:image/') ? existing.image : null
  const previewImg = overlay.querySelector<HTMLImageElement>('#cmi-preview')
  const fileInput = overlay.querySelector<HTMLInputElement>('#cmi-file')
  const imgInput = overlay.querySelector<HTMLInputElement>('#cmi-image')

  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files?.[0]
    if (!file) return
    try {
      const dataUrl = await readImageAsCompressedDataUrl(file)
      selectedDataUrl = dataUrl
      if (previewImg) previewImg.src = dataUrl
      if (imgInput) imgInput.value = ''
    } catch {
      alert('Não foi possível carregar essa imagem.')
    }
  })

  imgInput?.addEventListener('input', () => {
    const val = imgInput.value.trim()
    if (val) {
      selectedDataUrl = null
      if (previewImg) previewImg.src = normalizeImage(val)
    }
  })

  overlay.querySelector('#cmi-cancel')?.addEventListener('click', () => overlay.remove())
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove()
  })

  overlay.querySelector('#cm-item-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const categoryId = overlay.querySelector<HTMLSelectElement>('#cmi-cat')?.value || activeCatId
    const catObj = categories.find((c) => c.id === categoryId)
    const name = (overlay.querySelector<HTMLInputElement>('#cmi-name')?.value || '').trim()
    const description = (overlay.querySelector<HTMLTextAreaElement>('#cmi-desc')?.value || '').trim()
    const price = priceConsultCheck?.checked ? 'Sob consulta' : (priceInput?.value || '').trim()
    const isOnlyOrder = Boolean(onlyOrderCheck?.checked)
    const stockRaw = (stockInput?.value || '').trim()
    const stock = !isOnlyOrder && stockRaw !== '' ? Math.max(0, parseInt(stockRaw, 10) || 0) : undefined
    const image = selectedDataUrl || normalizeImage(imgInput?.value || existing?.image || '')
    const serves = (overlay.querySelector<HTMLInputElement>('#cmi-serves')?.value || '').trim()
    const prontaEntrega = !isOnlyOrder && Boolean(prontaCheck?.checked)
    const noticeRaw = (noticeInput?.value || '').trim()
    const minNoticeDays = !prontaEntrega && noticeRaw !== '' ? Math.max(0, parseInt(noticeRaw, 10) || 0) : undefined
    const active = Boolean(overlay.querySelector<HTMLInputElement>('#cmi-active')?.checked)

    const item: Doce = {
      ...(existing || {}),
      id: existing?.id || slugId(name, 'item'),
      categoryId,
      category: catObj?.name || existing?.category || 'Comida',
      name: name || 'Novo item',
      description,
      price,
      stock,
      image,
      serves,
      prontaEntrega,
      minNoticeDays,
      active,
    }

    const catalog = getCatalog()
    const next = existing
      ? catalog.map((d) => (d.id === existing.id ? item : d))
      : [...catalog, item]

    saveCatalog(next)
    overlay.remove()
    renderComidas()
    showStatusToast(existing ? 'Item atualizado!' : 'Item adicionado!')
    await saveRemoteData({ catalog: next }, getAdminToken())
  })
}

async function persistCatalogChange(next: Doce[], toastMsg: string) {
  saveCatalog(next)
  renderComidas()
  showStatusToast(toastMsg)
  await saveRemoteData({ catalog: next }, getAdminToken())
}

function renderAdminTable(container: HTMLElement, allItems: Doce[], allCategories: Category[]) {
  const activeCount = allItems.filter((i) => i.active !== false).length
  const inactiveCount = allItems.filter((i) => i.active === false).length
  const prontaCount = allItems.filter((i) => Boolean(i.prontaEntrega)).length

  const normQuery = searchQuery
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

  const rows = allItems.filter((item) => {
    const catId = itemCategoryId(item, allCategories)
    if (selectedCategoryId !== 'all' && catId !== selectedCategoryId) return false
    if (adminStatusTab === 'active' && item.active === false) return false
    if (adminStatusTab === 'inactive' && item.active !== false) return false
    if (adminStatusTab === 'pronta' && !item.prontaEntrega) return false
    if (normQuery) {
      const hay = `${item.name} ${item.description} ${item.category}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
      if (!hay.includes(normQuery)) return false
    }
    return true
  })

  // Ocupa toda a largura do container (sai do grid-3)
  container.className = ''
  container.innerHTML = `
    <div class="bo-card">
      <div class="bo-tabs" role="tablist">
        <button type="button" class="bo-tab ${adminStatusTab === 'all' ? 'active' : ''}" data-bo-tab="all">
          Todos <span class="bo-tab-count">${allItems.length}</span>
        </button>
        <button type="button" class="bo-tab ${adminStatusTab === 'active' ? 'active' : ''}" data-bo-tab="active">
          Ativos <span class="bo-tab-count green">${activeCount}</span>
        </button>
        <button type="button" class="bo-tab ${adminStatusTab === 'inactive' ? 'active' : ''}" data-bo-tab="inactive">
          Inativos <span class="bo-tab-count">${inactiveCount}</span>
        </button>
        <button type="button" class="bo-tab ${adminStatusTab === 'pronta' ? 'active' : ''}" data-bo-tab="pronta">
          Pronta entrega <span class="bo-tab-count pink">${prontaCount}</span>
        </button>
      </div>

      <div class="bo-toolbar">
        <div class="bo-toolbar-left">
          <input type="search" id="bo-search-input" class="bo-input" placeholder="Buscar por nome ou descrição..." value="${escapeHtml(searchQuery)}" />
          <select id="bo-cat-select" class="bo-select" aria-label="Filtrar categoria">
            <option value="all" ${selectedCategoryId === 'all' ? 'selected' : ''}>Todas as categorias</option>
            ${allCategories.map((c) => `<option value="${escapeHtml(c.id)}" ${selectedCategoryId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}${c.visible ? '' : ' (Oculta)'}</option>`).join('')}
          </select>
        </div>
        <div class="bo-toolbar-right">
          <button type="button" class="btn btn-secondary" id="bo-view-grid" style="padding: 8px 12px; font-size: 0.85rem;">Ver como cliente</button>
          <button type="button" class="btn btn-secondary" id="bo-new-cat" style="padding: 8px 12px; font-size: 0.85rem;">+ Categoria</button>
          <button type="button" class="btn btn-primary" id="bo-new-item" style="padding: 8px 14px; font-size: 0.85rem;">+ Adicionar item</button>
        </div>
      </div>

      <div class="bo-table-wrap">
        <table class="bo-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Categoria</th>
              <th>Preço</th>
              <th>Status</th>
              <th>Entrega</th>
              <th>Estoque</th>
              <th style="text-align: right;">Ações</th>
            </tr>
          </thead>
          <tbody>
            ${rows.length === 0 ? `
              <tr>
                <td colspan="7" style="text-align: center; padding: 36px 16px; color: #7c6457;">
                  Nenhum item encontrado com esses filtros.
                </td>
              </tr>
            ` : rows.map((item) => {
              const isActive = item.active !== false
              const hasStock = typeof item.stock === 'number'
              const stockVal = hasStock ? item.stock! : 0
              const catName = allCategories.find((c) => c.id === itemCategoryId(item, allCategories))?.name || item.category

              return `
                <tr class="${isActive ? '' : 'bo-row-inactive'}" data-id="${escapeHtml(item.id)}">
                  <td>
                    <div class="bo-item-cell">
                      <img class="bo-item-thumb" src="${escapeHtml(item.image)}" alt="" onerror="this.src='/imagens/logo.jpeg'" />
                      <div>
                        <div class="bo-item-name">${escapeHtml(item.name)}</div>
                        <div class="bo-item-desc" title="${escapeHtml(item.description)}">${escapeHtml(item.description || 'Sem descrição')}</div>
                      </div>
                    </div>
                  </td>
                  <td><span class="badge">${escapeHtml(catName)}</span></td>
                  <td><strong>${item.price ? escapeHtml(item.price) : 'Sob consulta'}</strong></td>
                  <td>
                    <button type="button" class="bo-switch ${isActive ? 'on' : ''}" data-bo-toggle-active="${escapeHtml(item.id)}" aria-label="Alternar ativo/inativo">
                      <span class="bo-switch-track"><span class="bo-switch-thumb"></span></span>
                      <span class="bo-switch-label">${isActive ? 'Ativo' : 'Inativo'}</span>
                    </button>
                  </td>
                  <td>
                    <button type="button" class="bo-pill-btn ${item.prontaEntrega ? 'bo-pill-pronta' : 'bo-pill-encomenda'}" data-bo-toggle-pronta="${escapeHtml(item.id)}" title="Clique para alternar">
                      ${item.prontaEntrega ? 'Pronta entrega' : 'Sob encomenda'}
                    </button>
                    ${!item.prontaEntrega && typeof item.minNoticeDays === 'number' && item.minNoticeDays > 0 ? `<div style="font-size:0.74rem;color:#7c6457;margin-top:3px;">Mín. ${item.minNoticeDays} dia(s)</div>` : ''}
                  </td>
                  <td>
                    ${hasStock ? `
                      <div class="bo-stepper ${stockVal === 0 ? 'zero' : ''}">
                        <button type="button" data-bo-stock-dec="${escapeHtml(item.id)}" aria-label="Diminuir estoque">−</button>
                        <span>${stockVal}</span>
                        <button type="button" data-bo-stock-inc="${escapeHtml(item.id)}" aria-label="Aumentar estoque">+</button>
                      </div>
                    ` : `
                      <button type="button" class="bo-icon-btn" data-bo-stock-init="${escapeHtml(item.id)}" title="Ativar controle de estoque">Sem limite · +</button>
                    `}
                  </td>
                  <td style="text-align: right;">
                    <div class="bo-menu-wrap">
                      <button type="button" class="bo-dots-btn" data-bo-menu-toggle="${escapeHtml(item.id)}" aria-label="Ações" aria-expanded="false">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <circle cx="12" cy="5" r="2"/>
                          <circle cx="12" cy="12" r="2"/>
                          <circle cx="12" cy="19" r="2"/>
                        </svg>
                      </button>
                      <div class="bo-dropdown" data-bo-menu="${escapeHtml(item.id)}" role="menu">
                        <button type="button" role="menuitem" data-bo-edit="${escapeHtml(item.id)}">Editar</button>
                        <button type="button" role="menuitem" data-bo-dup="${escapeHtml(item.id)}">Duplicar</button>
                        <button type="button" role="menuitem" data-bo-toggle-active="${escapeHtml(item.id)}">${isActive ? 'Desativar' : 'Ativar'}</button>
                        <button type="button" role="menuitem" data-bo-toggle-pronta="${escapeHtml(item.id)}">${item.prontaEntrega ? 'Marcar sob encomenda' : 'Marcar pronta entrega'}</button>
                        <div class="bo-dropdown-sep"></div>
                        <button type="button" role="menuitem" class="danger" data-bo-del="${escapeHtml(item.id)}">Remover</button>
                      </div>
                    </div>
                  </td>
                </tr>
              `
            }).join('')}
          </tbody>
        </table>
      </div>

      <div class="bo-footer">
        <span>Mostrando <strong>${rows.length}</strong> de <strong>${allItems.length}</strong> item(ns)</span>
        <span>Dica: clique em <strong>Ativo/Inativo</strong>, <strong>Entrega</strong> ou <strong>− / +</strong> para alterar na hora, sem abrir modal.</span>
      </div>
    </div>
  `

  // Bind tabs
  container.querySelectorAll<HTMLButtonElement>('[data-bo-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      adminStatusTab = (btn.dataset.boTab as typeof adminStatusTab) || 'all'
      renderComidas()
    })
  })

  // Bind toolbar
  const boSearch = container.querySelector<HTMLInputElement>('#bo-search-input')
  boSearch?.addEventListener('input', () => {
    searchQuery = boSearch.value
    const cursor = boSearch.selectionStart
    renderComidas()
    const fresh = document.getElementById('bo-search-input') as HTMLInputElement | null
    if (fresh) {
      fresh.focus()
      if (cursor !== null) fresh.setSelectionRange(cursor, cursor)
    }
  })

  container.querySelector<HTMLSelectElement>('#bo-cat-select')?.addEventListener('change', (e) => {
    selectedCategoryId = (e.target as HTMLSelectElement).value || 'all'
    renderComidas()
  })

  container.querySelector('#bo-view-grid')?.addEventListener('click', () => {
    adminViewMode = 'grid'
    renderComidas()
  })
  container.querySelector('#bo-new-cat')?.addEventListener('click', () => openCategoryModal())
  container.querySelector('#bo-new-item')?.addEventListener('click', () => openItemModal(undefined, selectedCategoryId))

  // Bind inline status toggle (Ativo / Inativo)
  container.querySelectorAll<HTMLButtonElement>('[data-bo-toggle-active]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.boToggleActive
      const next = getCatalog().map((d) => (d.id === id ? { ...d, active: d.active === false } : d))
      const updated = next.find((d) => d.id === id)
      persistCatalogChange(next, updated?.active !== false ? `"${updated?.name}" ativado!` : `"${updated?.name}" marcado como inativo.`)
    })
  })

  // Bind inline pronta entrega toggle
  container.querySelectorAll<HTMLButtonElement>('[data-bo-toggle-pronta]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.boTogglePronta
      const next = getCatalog().map((d) => (d.id === id ? { ...d, prontaEntrega: !d.prontaEntrega } : d))
      const updated = next.find((d) => d.id === id)
      persistCatalogChange(next, updated?.prontaEntrega ? `"${updated?.name}" marcado como pronta entrega!` : `"${updated?.name}" alterado para sob encomenda.`)
    })
  })

  // Bind inline stock stepper (− / + / iniciar)
  container.querySelectorAll<HTMLButtonElement>('[data-bo-stock-dec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.boStockDec
      const next = getCatalog().map((d) => {
        if (d.id !== id) return d
        const cur = typeof d.stock === 'number' ? d.stock : 0
        return { ...d, stock: Math.max(0, cur - 1) }
      })
      persistCatalogChange(next, 'Estoque atualizado!')
    })
  })
  container.querySelectorAll<HTMLButtonElement>('[data-bo-stock-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.boStockInc
      const next = getCatalog().map((d) => {
        if (d.id !== id) return d
        const cur = typeof d.stock === 'number' ? d.stock : 0
        return { ...d, stock: cur + 1 }
      })
      persistCatalogChange(next, 'Estoque atualizado!')
    })
  })
  container.querySelectorAll<HTMLButtonElement>('[data-bo-stock-init]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.boStockInit
      const next = getCatalog().map((d) => (d.id === id ? { ...d, stock: 1 } : d))
      persistCatalogChange(next, 'Controle de estoque ativado (1 un.).')
    })
  })

  // Bind row 3-dots dropdown menu (⋮)
  const closeAllMenus = () => {
    container.querySelectorAll<HTMLElement>('.bo-dropdown.open').forEach((m) => m.classList.remove('open'))
    container.querySelectorAll<HTMLButtonElement>('[data-bo-menu-toggle]').forEach((b) => b.setAttribute('aria-expanded', 'false'))
  }
  container.querySelectorAll<HTMLButtonElement>('[data-bo-menu-toggle]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation()
      const id = btn.dataset.boMenuToggle
      const menu = container.querySelector<HTMLElement>(`[data-bo-menu="${id}"]`)
      const isOpen = menu?.classList.contains('open')
      closeAllMenus()
      if (menu && !isOpen) {
        menu.classList.add('open')
        btn.setAttribute('aria-expanded', 'true')
      }
    })
  })
  document.addEventListener('click', closeAllMenus, { once: false })

  // Bind row actions
  container.querySelectorAll<HTMLButtonElement>('[data-bo-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = getCatalog().find((d) => d.id === btn.dataset.boEdit)
      if (item) openItemModal(item)
    })
  })
  container.querySelectorAll<HTMLButtonElement>('[data-bo-dup]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = getCatalog().find((d) => d.id === btn.dataset.boDup)
      if (!item) return
      const copy: Doce = { ...item, id: slugId(item.name, 'item'), name: `${item.name} (cópia)` }
      persistCatalogChange([...getCatalog(), copy], 'Item duplicado!')
    })
  })
  container.querySelectorAll<HTMLButtonElement>('[data-bo-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.boDel
      if (!id || !confirm('Remover este item?')) return
      persistCatalogChange(getCatalog().filter((d) => d.id !== id), 'Item removido!')
    })
  })

  renderCartButton()
}

export function renderComidas() {
  const bar = document.getElementById('comidas-categories-bar')
  const header = document.getElementById('comidas-active-header')
  const grid = document.getElementById('comidas-grid')
  if (!bar || !grid) return

  ensureModalStyles()
  const isAdmin = isInlineAdminUnlocked()
  const allCategories = getCategories()
  const visibleCategories = isAdmin ? allCategories : allCategories.filter((c) => c.visible)
  const allItems = getCatalog()

  if (selectedCategoryId !== 'all' && !visibleCategories.some((c) => c.id === selectedCategoryId)) {
    selectedCategoryId = 'all'
  }

  bar.innerHTML = [
    `<button type="button" class="cm-chip ${selectedCategoryId === 'all' ? 'active' : ''}" data-cat="all">Todas</button>`,
    ...visibleCategories.map((c) => {
      const count = allItems.filter((it) => itemCategoryId(it, allCategories) === c.id && (isAdmin || it.active !== false)).length
      return `<button type="button" class="cm-chip ${selectedCategoryId === c.id ? 'active' : ''} ${c.visible ? '' : 'hidden-cat'}" data-cat="${escapeHtml(c.id)}">${escapeHtml(c.name)} <span style="opacity:0.7;font-size:0.85em;">(${count})</span>${c.visible ? '' : ' · Oculta'}</button>`
    }),
    isAdmin ? `<button type="button" class="cm-chip cm-chip-add" id="cm-new-cat">+ Nova categoria</button>` : '',
  ].join('')

  bar.querySelectorAll<HTMLButtonElement>('button[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCategoryId = btn.dataset.cat || 'all'
      renderComidas()
    })
  })
  bar.querySelector('#cm-new-cat')?.addEventListener('click', () => openCategoryModal())

  const selectedCat = visibleCategories.find((c) => c.id === selectedCategoryId)
  if (header) {
    if (selectedCat) {
      header.innerHTML = `
        <h2 style="margin-bottom: 6px;">${escapeHtml(selectedCat.name)}</h2>
        ${selectedCat.description ? `<p style="color: var(--cacau-30); max-width: 60ch; margin: 0 auto;">${escapeHtml(selectedCat.description)}</p>` : ''}
        ${isAdmin ? `
          <div style="display: flex; justify-content: center; gap: 8px; margin-top: 12px; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary" id="cm-edit-cat" style="padding: 6px 12px; font-size: 0.85rem;">Editar categoria</button>
            <button type="button" class="btn btn-secondary" id="cm-toggle-cat" style="padding: 6px 12px; font-size: 0.85rem;">${selectedCat.visible ? 'Ocultar categoria' : 'Mostrar categoria'}</button>
            <button type="button" class="btn" id="cm-del-cat" style="padding: 6px 12px; font-size: 0.85rem; background: var(--cacau-30); color: #fff;">Excluir</button>
            ${adminViewMode === 'grid' ? '<button type="button" class="btn btn-primary" id="cm-switch-table" style="padding: 6px 12px; font-size: 0.85rem;">Voltar para tabela admin</button>' : ''}
          </div>
        ` : ''}
      `
      header.querySelector('#cm-edit-cat')?.addEventListener('click', () => openCategoryModal(selectedCat))
      header.querySelector('#cm-toggle-cat')?.addEventListener('click', () => {
        saveCategories(allCategories.map((c) => (c.id === selectedCat.id ? { ...c, visible: !c.visible } : c)))
        renderComidas()
        showStatusToast(selectedCat.visible ? 'Categoria ocultada.' : 'Categoria visível no site!')
      })
      header.querySelector('#cm-del-cat')?.addEventListener('click', () => {
        if (!confirm(`Excluir a categoria "${selectedCat.name}"? Os itens continuarão salvos.`)) return
        saveCategories(allCategories.filter((c) => c.id !== selectedCat.id))
        selectedCategoryId = 'all'
        renderComidas()
        showStatusToast('Categoria excluída.')
      })
      header.querySelector('#cm-switch-table')?.addEventListener('click', () => {
        adminViewMode = 'table'
        renderComidas()
      })
    } else {
      header.innerHTML = isAdmin && adminViewMode === 'grid'
        ? '<button type="button" class="btn btn-primary" id="cm-switch-table" style="padding: 7px 14px; font-size: 0.85rem;">Voltar para tabela admin</button>'
        : ''
      header.querySelector('#cm-switch-table')?.addEventListener('click', () => {
        adminViewMode = 'table'
        renderComidas()
      })
    }
  }

  // No modo admin, mostra por padrão a tabela estilo Backoffice com toggles inline
  const publicSearchRow = document.getElementById('comidas-filter-row')
  if (isAdmin && adminViewMode === 'table') {
    if (publicSearchRow) publicSearchRow.style.display = 'none'
    renderAdminTable(grid, allItems, allCategories)
    return
  }
  if (publicSearchRow) publicSearchRow.style.display = 'flex'
  grid.className = 'grid-3'

  const allowedCatIds = new Set(visibleCategories.map((c) => c.id))
  const normQuery = searchQuery
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

  const filteredItems = allItems
    .filter((item) => {
      if (!isAdmin && item.active === false) return false
      const catId = itemCategoryId(item, allCategories)
      if (!isAdmin && !allowedCatIds.has(catId)) return false
      if (selectedCategoryId !== 'all' && catId !== selectedCategoryId) return false
      if (onlyProntaFilter && !item.prontaEntrega) return false
      if (normQuery) {
        const hay = `${item.name} ${item.description} ${item.category}`
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
        if (!hay.includes(normQuery)) return false
      }
      return true
    })
    .sort((a, b) => Number(b.prontaEntrega) - Number(a.prontaEntrega))

  const cardsHtml = filteredItems
    .map((item) => {
      const hasStock = typeof item.stock === 'number'
      const outOfStock = Boolean(hasStock && item.stock === 0)
      const hidden = item.active === false
      const catName = allCategories.find((c) => c.id === itemCategoryId(item, allCategories))?.name || item.category

      return `
        <article class="card" style="${hidden ? 'opacity: 0.6; border: 1.5px dashed rgba(90,58,40,0.35);' : ''}">
          <div class="card-media">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" width="600" height="450" onerror="this.src='/imagens/logo.jpeg'" />
          </div>
          <div class="card-body">
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px;">
              <span class="badge">${escapeHtml(catName)}</span>
              ${item.prontaEntrega && !outOfStock ? '<span class="badge" style="background: var(--rosa-morango); color: #fff;">Pronta entrega</span>' : ''}
              ${outOfStock ? '<span class="badge" style="background: var(--cacau-30); color: #fff;">Esgotado</span>' : ''}
              ${hidden ? '<span class="badge" style="background: #5a3a28; color: #fff;">Oculto</span>' : ''}
            </div>
            <h3 class="card-title">${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.description)}</p>
            ${item.price ? `<p style="font-size: 1.1rem;"><strong>${escapeHtml(item.price)}</strong></p>` : ''}
            <p style="font-size: 0.92rem;">
              <strong>${item.prontaEntrega && !outOfStock ? 'Disponível para entrega' : 'Sob encomenda'}</strong>
              ${!item.prontaEntrega && typeof item.minNoticeDays === 'number' && item.minNoticeDays > 0 ? ` · Mín. ${item.minNoticeDays} dia${item.minNoticeDays === 1 ? '' : 's'} de antecedência` : ''}
              ${hasStock ? ` · ${outOfStock ? '0 disp.' : `${item.stock} disp.`}` : ''}
              ${item.serves ? ` · Serve ${escapeHtml(item.serves)}` : ''}
            </p>
            <div class="card-actions">
              <a href="/doce?id=${encodeURIComponent(item.id)}" class="btn btn-secondary">Ver detalhes</a>
              ${!outOfStock ? `<button type="button" class="btn btn-primary js-cm-add-cart" data-id="${escapeHtml(item.id)}">+ Carrinho</button>` : `<a href="${waLink(item.name)}" class="btn btn-primary" target="_blank" rel="noreferrer">Encomendar</a>`}
            </div>
            ${isAdmin ? `
              <div style="display: flex; gap: 6px; margin-top: 10px; padding-top: 10px; border-top: 1px dashed rgba(90,58,40,0.2);">
                <button type="button" class="btn btn-secondary js-cm-edit" data-id="${escapeHtml(item.id)}" style="flex: 1; padding: 6px 8px; font-size: 0.82rem;">Editar</button>
                <button type="button" class="btn btn-secondary js-cm-dup" data-id="${escapeHtml(item.id)}" style="padding: 6px 8px; font-size: 0.82rem;">Duplicar</button>
                <button type="button" class="btn js-cm-del" data-id="${escapeHtml(item.id)}" style="padding: 6px 8px; font-size: 0.82rem; background: var(--cacau-30); color: #fff;">Remover</button>
              </div>
            ` : ''}
          </div>
        </article>
      `
    })
    .join('')

  const addCardHtml = isAdmin
    ? `
      <button type="button" id="cm-add-item-card" class="card" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 360px; border: 2px dashed rgba(214,93,122,0.65); background: rgba(255,248,240,0.75); cursor: pointer; gap: 10px; color: #3d2518; font-family: inherit;">
        <span style="width: 64px; height: 64px; border-radius: 999px; background: #d65d7a; color: #fff; font-size: 2.2rem; display: inline-flex; align-items: center; justify-content: center;">+</span>
        <strong style="font-size: 1.1rem;">Adicionar item</strong>
        <span style="font-size: 0.9rem; opacity: 0.75; text-align: center; padding: 0 16px;">${selectedCat ? `Em "${escapeHtml(selectedCat.name)}"` : 'Escolha a categoria, foto, preço e estoque'}</span>
      </button>
    `
    : ''

  if (!cardsHtml && !addCardHtml) {
    grid.innerHTML = '<p class="text-center" style="grid-column: 1 / -1;">Nenhum item disponível nesta categoria no momento.</p>'
    return
  }

  grid.innerHTML = cardsHtml + addCardHtml

  grid.querySelector('#cm-add-item-card')?.addEventListener('click', () => openItemModal(undefined, selectedCategoryId))
  grid.querySelectorAll<HTMLButtonElement>('.js-cm-add-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = getCatalog().find((d) => d.id === btn.dataset.id)
      if (item) addToCart(item)
    })
  })
  renderCartButton()
  grid.querySelectorAll<HTMLButtonElement>('.js-cm-edit').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = getCatalog().find((d) => d.id === btn.dataset.id)
      if (item) openItemModal(item)
    })
  })
  grid.querySelectorAll<HTMLButtonElement>('.js-cm-dup').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = getCatalog().find((d) => d.id === btn.dataset.id)
      if (!item) return
      const copy: Doce = { ...item, id: slugId(item.name, 'item'), name: `${item.name} (cópia)` }
      const next = [...getCatalog(), copy]
      saveCatalog(next)
      renderComidas()
      showStatusToast('Item duplicado!')
    })
  })
  grid.querySelectorAll<HTMLButtonElement>('.js-cm-del').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id
      if (!id || !confirm('Remover este item?')) return
      const next = getCatalog().filter((d) => d.id !== id)
      saveCatalog(next)
      renderComidas()
      showStatusToast('Item removido!')
      await saveRemoteData({ catalog: next }, getAdminToken())
    })
  })
}

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('comidas-search') as HTMLInputElement | null
  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value
    renderComidas()
  })

  const prontaCheck = document.getElementById('comidas-only-pronta') as HTMLInputElement | null
  prontaCheck?.addEventListener('change', () => {
    onlyProntaFilter = prontaCheck.checked
    renderComidas()
  })

  renderComidas()
  loadRemoteData().then((res) => {
    if (res.source === 'supabase') renderComidas()
  })
  // Atualiza quando o editor inline desbloquear com o código
  window.addEventListener('tetecakes:inline-unlocked', () => renderComidas())
  window.addEventListener('tetecakes:doces-rendered', () => renderComidas())
})
