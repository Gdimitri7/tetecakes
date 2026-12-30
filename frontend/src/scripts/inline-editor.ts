// Modo de edição visual inline (ativado apenas via URL secreta + código).
// Exemplo de acesso:
//   http://localhost:5173/doces.html?acesso=tetecakes
//   https://SEU-SITE.netlify.app/doces?acesso=tetecakes
//
// Ao informar o código correto, o site continua visualmente idêntico,
// mas os textos da página ficam editáveis diretamente ao clicar.

import {
  getTexts,
  saveTexts,
  getCatalog,
  saveCatalog,
  renderDoces,
  saveRemoteData,
  getAdminToken,
  saveAdminToken,
  Doce
} from './catalog'

const URL_TRIGGER_PARAM = 'acesso'
const URL_TRIGGER_VALUE = 'tetecakes'
const SESSION_KEY = 'tetecakes:inline-admin-unlocked'
const DEFAULT_LOCAL_CODE = 'tete2026'

function pageKeyPrefix(): string {
  const path = window.location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/index'
  return `page:${path}`
}

function getEditableElements(): HTMLElement[] {
  const main = document.querySelector('main') || document.body
  const footer = document.querySelector('footer')
  const selector = '[data-text-key], h1, h2, h3, h4, p, li, blockquote, figcaption, .section-label, .text-sub'
  const mainCandidates = Array.from(main.querySelectorAll<HTMLElement>(selector))
  const footerCandidates = footer
    ? Array.from(footer.querySelectorAll<HTMLElement>('[data-text-key]'))
    : []
  const candidates = [...mainCandidates, ...footerCandidates]

  return candidates.filter((el) => {
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) {
      return false
    }
    if (
      el.closest('#inline-admin-bar') ||
      el.closest('#inline-admin-modal') ||
      el.closest('#doces-grid') ||
      el.closest('#comidas-grid') ||
      el.closest('#comidas-categories-bar') ||
      el.closest('#comidas-active-header') ||
      el.closest('#doce-detail') ||
      el.closest('#admin-catalog-list') ||
      el.closest('#admin-dates-list') ||
      el.closest('#admin-schedule-list') ||
      el.closest('#admin-texts-list') ||
      el.closest('form')
    ) {
      return false
    }
    // Ignora parágrafos vazios ou que só têm ícones/imagens
    if ((el.textContent ?? '').trim() === '') return false
    // Evita editar um container que já tem outro elemento editável filho com data-text-key
    if (el.querySelector('[data-text-key]')) return false
    return true
  })
}

function keyForElement(el: HTMLElement, index: number): string {
  const explicit = el.dataset.textKey
  if (explicit) return explicit
  return `${pageKeyPrefix()}:${el.tagName.toLowerCase()}:${index}`
}

export function applyInlineTextOverrides() {
  const texts = getTexts()
  const elements = getEditableElements()
  elements.forEach((el, index) => {
    const key = keyForElement(el, index)
    if (texts[key] && texts[key].trim() !== '') {
      el.textContent = texts[key]
    }
  })
}

function injectEditorStyles() {
  if (document.getElementById('inline-admin-styles')) return
  const style = document.createElement('style')
  style.id = 'inline-admin-styles'
  style.textContent = `
    .inline-editable {
      outline: 1.5px dashed rgba(214, 93, 122, 0.55);
      outline-offset: 4px;
      border-radius: 6px;
      cursor: text;
      transition: outline-color 0.15s ease, background-color 0.15s ease;
    }
    .inline-editable:hover {
      outline-color: rgba(214, 93, 122, 0.95);
      background-color: rgba(214, 93, 122, 0.06);
    }
    .inline-editable:focus {
      outline: 2px solid #d65d7a;
      background-color: rgba(255, 255, 255, 0.85);
    }
    #inline-admin-bar {
      position: fixed;
      bottom: 18px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 9999;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      background: #3d2518;
      color: #fff8f0;
      border-radius: 999px;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
      font-family: inherit;
      font-size: 0.9rem;
    }
    #inline-admin-bar button,
    #inline-admin-bar a {
      border: none;
      border-radius: 999px;
      padding: 7px 14px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    #inline-admin-bar .ia-save {
      background: #25D366;
      color: #fff;
    }
    #inline-admin-bar .ia-link {
      background: rgba(255, 255, 255, 0.14);
      color: #fff8f0;
    }
    #inline-admin-bar .ia-reset {
      background: rgba(255, 255, 255, 0.12);
      color: #ffd7c2;
    }
    #inline-admin-bar .ia-exit {
      background: #d65d7a;
      color: #fff;
    }
    #inline-admin-modal {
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
    #inline-admin-modal .ia-box {
      width: 100%;
      max-width: 380px;
      background: #fff8f0;
      color: #3d2518;
      border-radius: 18px;
      padding: 24px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
      display: grid;
      gap: 12px;
    }
    #inline-admin-modal input {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid rgba(90, 58, 40, 0.25);
      font-size: 1rem;
    }
    #inline-admin-modal .ia-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
    }
  `
  document.head.appendChild(style)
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

function attachBRLMask(input: HTMLInputElement | null) {
  if (!input) return
  if (input.value) {
    input.value = formatBRLMask(input.value)
  }
  input.setAttribute('inputmode', 'numeric')
  input.addEventListener('input', () => {
    input.value = formatBRLMask(input.value)
  })
}

function generateId(name: string): string {
  const base = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `${base || 'item'}-${Math.random().toString(36).slice(2, 6)}`
}

function normalizeImage(path: string): string {
  const p = path.trim()
  if (!p) return '/imagens/logo.jpeg'
  if (p.startsWith('http') || p.startsWith('/') || p.startsWith('data:image/')) return p
  return `/imagens/${p}`
}

function readImageAsCompressedDataUrl(file: File, maxWidth = 900, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Arquivo de imagem inválido.'))
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1
        const w = Math.max(1, Math.round(img.width * scale))
        const h = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(String(reader.result))
          return
        }
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

function showProductModal(existing?: Doce) {
  injectEditorStyles()
  document.getElementById('inline-product-modal')?.remove()

  const isEdit = Boolean(existing)
  const overlay = document.createElement('div')
  overlay.id = 'inline-admin-modal'
  overlay.setAttribute('data-role', 'product-modal')
  overlay.innerHTML = `
    <div class="ia-box" style="max-width: 480px; max-height: 90vh; overflow-y: auto;" role="dialog" aria-modal="true" aria-label="${isEdit ? 'Editar item' : 'Adicionar item'}">
      <h2 style="margin: 0; font-size: 1.25rem;">${isEdit ? 'Editar item' : 'Adicionar novo item'}</h2>
      <form id="ia-product-form" style="display: grid; gap: 10px;">
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Nome</strong>
          <input type="text" id="iap-name" required value="${(existing?.name || '').replace(/"/g, '&quot;')}" placeholder="Ex.: Brownie de Ninho" />
        </label>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Categoria / Tags</strong>
            <input type="text" id="iap-category" value="${(existing?.category || 'Brownie').replace(/"/g, '&quot;')}" placeholder="Brownie, Salgado..." />
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Preço (R$)</strong>
            <input type="text" id="iap-price" inputmode="numeric" value="${(existing?.price || '').replace(/"/g, '&quot;')}" placeholder="R$ 0,00" />
          </label>
        </div>
        <div style="display: grid; gap: 6px; font-size: 0.9rem;">
          <strong>Foto</strong>
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <img id="iap-preview" src="${normalizeImage(existing?.image || '')}" alt="Prévia" style="width: 72px; height: 54px; object-fit: cover; border-radius: 8px; border: 1px solid rgba(90,58,40,0.2); background: #fff;" />
            <label style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 10px; background: #3d2518; color: #fff; font-weight: 600; font-size: 0.85rem; cursor: pointer;">
              Escolher ficheiro do computador
              <input type="file" id="iap-file" accept="image/*" style="display: none;" />
            </label>
          </div>
          <input type="text" id="iap-image" value="${(existing?.image && !existing.image.startsWith('data:') ? existing.image : '').replace(/"/g, '&quot;')}" placeholder="Ou cole um link/caminho (opcional)" />
        </div>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Descrição</strong>
          <textarea id="iap-desc" rows="3" style="width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(90,58,40,0.25); font-family: inherit;">${existing?.description || ''}</textarea>
        </label>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Estoque / Máximo</strong>
            <input type="number" id="iap-stock" min="0" value="${typeof existing?.stock === 'number' ? existing.stock : ''}" placeholder="Ex.: 10" />
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Serve (opcional)</strong>
            <input type="text" id="iap-serves" value="${(existing?.serves || '').replace(/"/g, '&quot;')}" placeholder="Ex.: 6 a 8 pessoas" />
          </label>
        </div>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 0.9rem; cursor: pointer;">
          <input type="checkbox" id="iap-only-order" ${existing && typeof existing.stock !== 'number' && !existing.prontaEntrega ? 'checked' : ''} style="width: auto;" />
          <span><strong>Apenas sob encomenda</strong> (sem controle de quantidade)</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 0.92rem; cursor: pointer;">
          <input type="checkbox" id="iap-pronta" ${existing?.prontaEntrega ? 'checked' : ''} style="width: auto;" />
          <span>Disponível para <strong>Pronta entrega</strong></span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 0.92rem; cursor: pointer;">
          <input type="checkbox" id="iap-active" ${existing?.active !== false ? 'checked' : ''} style="width: auto;" />
          <span>Visível no site</span>
        </label>
        <div class="ia-actions" style="margin-top: 6px;">
          <button type="button" id="iap-cancel" style="padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(90,58,40,0.2); background: transparent; cursor: pointer;">Cancelar</button>
          <button type="submit" style="padding: 8px 16px; border-radius: 10px; border: none; background: #25D366; color: #fff; font-weight: 600; cursor: pointer;">${isEdit ? 'Salvar alterações' : 'Adicionar'}</button>
        </div>
      </form>
    </div>
  `
  document.body.appendChild(overlay)

  const iapStockInput = overlay.querySelector<HTMLInputElement>('#iap-stock')
  const iapOnlyOrder = overlay.querySelector<HTMLInputElement>('#iap-only-order')
  const iapPronta = overlay.querySelector<HTMLInputElement>('#iap-pronta')
  const syncIapOnlyOrder = () => {
    const only = Boolean(iapOnlyOrder?.checked)
    if (iapStockInput) {
      iapStockInput.disabled = only
      if (only) iapStockInput.value = ''
    }
    if (only && iapPronta) iapPronta.checked = false
  }
  iapOnlyOrder?.addEventListener('change', syncIapOnlyOrder)
  iapPronta?.addEventListener('change', () => {
    if (iapPronta.checked && iapOnlyOrder) {
      iapOnlyOrder.checked = false
      if (iapStockInput) iapStockInput.disabled = false
    }
  })
  syncIapOnlyOrder()

  let selectedDataUrl: string | null = existing?.image?.startsWith('data:image/') ? existing.image : null
  const previewImg = overlay.querySelector<HTMLImageElement>('#iap-preview')
  const fileInput = overlay.querySelector<HTMLInputElement>('#iap-file')
  const imageTextInput = overlay.querySelector<HTMLInputElement>('#iap-image')
  attachBRLMask(overlay.querySelector<HTMLInputElement>('#iap-price'))

  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files?.[0]
    if (!file) return
    try {
      const dataUrl = await readImageAsCompressedDataUrl(file)
      selectedDataUrl = dataUrl
      if (previewImg) previewImg.src = dataUrl
      if (imageTextInput) imageTextInput.value = ''
    } catch {
      alert('Não foi possível carregar essa imagem. Tente outro ficheiro JPG ou PNG.')
    }
  })

  imageTextInput?.addEventListener('input', () => {
    const val = imageTextInput.value.trim()
    if (val) {
      selectedDataUrl = null
      if (previewImg) previewImg.src = normalizeImage(val)
    }
  })

  overlay.querySelector('#iap-cancel')?.addEventListener('click', () => overlay.remove())
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove()
  })

  overlay.querySelector('#ia-product-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const name = (overlay.querySelector<HTMLInputElement>('#iap-name')?.value || '').trim()
    const category = (overlay.querySelector<HTMLInputElement>('#iap-category')?.value || '').trim() || 'Doce'
    const price = (overlay.querySelector<HTMLInputElement>('#iap-price')?.value || '').trim()
    const rawPath = (overlay.querySelector<HTMLInputElement>('#iap-image')?.value || '').trim()
    const image = selectedDataUrl || normalizeImage(rawPath || existing?.image || '')
    const description = (overlay.querySelector<HTMLTextAreaElement>('#iap-desc')?.value || '').trim()
    const isOnlyOrder = Boolean(iapOnlyOrder?.checked)
    const stockRaw = (iapStockInput?.value || '').trim()
    const stock = !isOnlyOrder && stockRaw !== '' ? Math.max(0, parseInt(stockRaw, 10) || 0) : undefined
    const serves = (overlay.querySelector<HTMLInputElement>('#iap-serves')?.value || '').trim()
    const prontaEntrega = !isOnlyOrder && Boolean(iapPronta?.checked)
    const active = Boolean(overlay.querySelector<HTMLInputElement>('#iap-active')?.checked)

    const item: Doce = {
      ...(existing || {}),
      id: existing?.id || generateId(name),
      name: name || 'Novo item',
      category,
      price,
      image,
      description,
      stock,
      serves,
      prontaEntrega,
      active,
    }

    const catalog = getCatalog()
    const next = existing
      ? catalog.map((d) => (d.id === existing.id ? item : d))
      : [...catalog, item]

    saveCatalog(next)
    overlay.remove()
    renderDoces()

    const msgEl = document.querySelector<HTMLElement>('#ia-msg')
    if (msgEl) msgEl.textContent = 'Salvando item...'
    const res = await saveRemoteData({ catalog: next }, getAdminToken())
    if (msgEl) {
      msgEl.textContent = res.source === 'supabase' && res.ok ? 'Item salvo online!' : res.ok ? 'Item salvo neste navegador!' : res.message
    }
  })
}

function bindCatalogAdminButtons() {
  const addBtn = document.getElementById('inline-add-doce-card')
  if (addBtn && !addBtn.dataset.bound) {
    addBtn.dataset.bound = '1'
    addBtn.addEventListener('click', () => showProductModal())
  }

  document.querySelectorAll<HTMLButtonElement>('.js-inline-edit-doce').forEach((btn) => {
    if (btn.dataset.bound) return
    btn.dataset.bound = '1'
    btn.addEventListener('click', () => {
      const id = btn.dataset.id
      const item = getCatalog().find((d) => d.id === id)
      if (item) showProductModal(item)
    })
  })

  document.querySelectorAll<HTMLButtonElement>('.js-inline-delete-doce').forEach((btn) => {
    if (btn.dataset.bound) return
    btn.dataset.bound = '1'
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id
      if (!id || !confirm('Remover este item do cardápio?')) return
      const next = getCatalog().filter((d) => d.id !== id)
      saveCatalog(next)
      renderDoces()
      const msgEl = document.querySelector<HTMLElement>('#ia-msg')
      const res = await saveRemoteData({ catalog: next }, getAdminToken())
      if (msgEl) {
        msgEl.textContent = res.source === 'supabase' && res.ok ? 'Item removido online!' : 'Item removido!'
      }
    })
  })
}

function enableInlineEditing() {
  injectEditorStyles()
  // Re-renderiza o grid para mostrar o card "+" e botões Editar/Remover
  renderDoces()
  bindCatalogAdminButtons()
  window.addEventListener('tetecakes:doces-rendered', bindCatalogAdminButtons)
  window.dispatchEvent(new CustomEvent('tetecakes:inline-unlocked'))

  const elements = getEditableElements()
  const originals = new Map<HTMLElement, string>()

  elements.forEach((el, index) => {
    const key = keyForElement(el, index)
    el.dataset.inlineKey = key
    el.setAttribute('contenteditable', 'true')
    el.setAttribute('spellcheck', 'true')
    el.classList.add('inline-editable')
    originals.set(el, el.textContent ?? '')

    // Se for um link no rodapé, evita navegar ao clicar para editar o texto
    if (el instanceof HTMLAnchorElement) {
      el.addEventListener('click', (e) => {
        e.preventDefault()
      })
    }
  })

  if (document.getElementById('inline-admin-bar')) return

  const bar = document.createElement('div')
  bar.id = 'inline-admin-bar'
  bar.innerHTML = `
    <span style="font-weight: 700; padding: 0 6px;">Admin</span>
    <a href="/cardapio" class="ia-link">Cardápio</a>
    <a href="/sobre" class="ia-link">Sobre</a>
    <a href="/como-encomendar" class="ia-link">Como encomendar</a>
    <a href="/contato" class="ia-link">Contato</a>
    <a href="/admin" class="ia-link">Estoque e horários</a>
    <span id="ia-msg" style="font-size: 0.78rem; opacity: 0.9;"></span>
    <button type="button" class="ia-save" id="ia-save-btn">Salvar alterações</button>
    <button type="button" class="ia-reset" id="ia-reset-btn">Restaurar</button>
    <button type="button" class="ia-exit" id="ia-exit-btn">Sair</button>
  `
  document.body.appendChild(bar)

  const msgEl = bar.querySelector<HTMLElement>('#ia-msg')
  const setMsg = (txt: string) => {
    if (msgEl) msgEl.textContent = txt
  }

  bar.querySelector('#ia-save-btn')?.addEventListener('click', async () => {
    const texts = getTexts()
    elements.forEach((el) => {
      const key = el.dataset.inlineKey
      if (key) {
        texts[key] = (el.textContent ?? '').trim()
      }
    })
    saveTexts(texts)
    setMsg('Salvando...')

    const token = getAdminToken()
    const res = await saveRemoteData({ texts }, token)
    if (res.source === 'supabase' && res.ok) {
      setMsg('Salvo online!')
    } else if (!res.ok) {
      setMsg(res.message)
    } else {
      setMsg('Salvo neste navegador!')
    }
  })

  bar.querySelector('#ia-reset-btn')?.addEventListener('click', () => {
    if (!confirm('Restaurar os textos desta página para o original salvo antes desta edição?')) return
    const texts = getTexts()
    elements.forEach((el) => {
      const key = el.dataset.inlineKey
      if (key) delete texts[key]
      const original = originals.get(el)
      if (original !== undefined) el.textContent = original
    })
    saveTexts(texts)
    setMsg('Textos restaurados.')
  })

  bar.querySelector('#ia-exit-btn')?.addEventListener('click', () => {
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
    const url = new URL(window.location.href)
    url.searchParams.delete(URL_TRIGGER_PARAM)
    if (/\/admin\/?$/.test(url.pathname) && url.pathname !== '/admin' && url.pathname !== '/admin/') {
      url.pathname = url.pathname.replace(/\/admin\/?$/, '') || '/'
    }
    window.location.href = url.toString()
  })
}

function isPageAdminPath(): boolean {
  const p = window.location.pathname.replace(/\/+$/, '')
  // Apenas sub-rotas como /cardapio/admin, /sobre/admin, /contato/admin (não o painel /admin)
  return p !== '/admin' && p !== '/admin.html' && /\/admin$/.test(p)
}

function stripPageAdminPath(): string {
  const url = new URL(window.location.href)
  url.searchParams.delete(URL_TRIGGER_PARAM)
  if (isPageAdminPath()) {
    url.pathname = url.pathname.replace(/\/admin\/?$/, '') || '/'
  }
  return url.toString()
}

function showCodeModal() {
  injectEditorStyles()
  if (document.getElementById('inline-admin-modal')) return

  const overlay = document.createElement('div')
  overlay.id = 'inline-admin-modal'
  overlay.innerHTML = `
    <div class="ia-box" role="dialog" aria-modal="true" aria-label="Código de edição">
      <h2 style="margin: 0; font-size: 1.25rem;">Modo edição (Área da dona)</h2>
      <p style="margin: 0; font-size: 0.92rem; opacity: 0.85;">Digite o código de acesso para editar os textos e itens em todas as páginas do site.</p>
      <input type="password" id="ia-code-input" placeholder="Código de acesso" autocomplete="off" />
      <small id="ia-code-error" style="color: #b91c1c; display: none;">Código incorreto.</small>
      <div class="ia-actions">
        <button type="button" id="ia-cancel-btn" style="padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(90,58,40,0.2); background: transparent; cursor: pointer;">Cancelar</button>
        <button type="button" id="ia-confirm-btn" style="padding: 8px 16px; border-radius: 10px; border: none; background: #3d2518; color: #fff; font-weight: 600; cursor: pointer;">Entrar</button>
      </div>
    </div>
  `
  document.body.appendChild(overlay)

  const input = overlay.querySelector<HTMLInputElement>('#ia-code-input')
  const err = overlay.querySelector<HTMLElement>('#ia-code-error')
  input?.focus()

  const confirm = () => {
    const code = (input?.value || '').trim()
    const savedAdminToken = getAdminToken()
    const validCodes = [DEFAULT_LOCAL_CODE]
    if (savedAdminToken) validCodes.push(savedAdminToken)

    if (!code || (!validCodes.includes(code) && !savedAdminToken && code !== DEFAULT_LOCAL_CODE)) {
      if (err) err.style.display = 'block'
      return
    }

    if (code !== DEFAULT_LOCAL_CODE) {
      saveAdminToken(code)
    }
    localStorage.setItem(SESSION_KEY, '1')
    sessionStorage.setItem(SESSION_KEY, '1')
    overlay.remove()

    if (isPageAdminPath()) {
      window.location.href = stripPageAdminPath()
      return
    }
    enableInlineEditing()
  }

  overlay.querySelector('#ia-confirm-btn')?.addEventListener('click', confirm)
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') confirm()
  })
  overlay.querySelector('#ia-cancel-btn')?.addEventListener('click', () => {
    overlay.remove()
    window.history.replaceState({}, '', stripPageAdminPath())
  })
}

export function initInlineEditor() {
  const params = new URLSearchParams(window.location.search)
  const trigger = params.get(URL_TRIGGER_PARAM)
  const unlocked =
    localStorage.getItem(SESSION_KEY) === '1' ||
    sessionStorage.getItem(SESSION_KEY) === '1'

  if (unlocked) {
    if (isPageAdminPath()) {
      window.location.replace(stripPageAdminPath())
      return
    }
    enableInlineEditing()
    return
  }

  if (trigger === URL_TRIGGER_VALUE || isPageAdminPath()) {
    showCodeModal()
  }
}
