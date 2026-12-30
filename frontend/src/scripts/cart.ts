// Carrinho global da Tete Cake's — funciona em todas as páginas do site.
// Inclui: subtotal em R$ + aviso de "sob consulta", Entrega/Retirada
// e validação automática do prazo mínimo (minNoticeDays).

import { Doce, getCatalog } from './catalog'

export interface CartItem {
  id: string
  name: string
  price?: string
  image: string
  quantity: number
  minNoticeDays?: number
  prontaEntrega?: boolean
}

const CART_KEY = 'tetecakes:cart'

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function whatsappNumber(): string {
  return document.getElementById('wa-number')?.textContent?.trim() || '351911067110'
}

export function getCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as CartItem[]
      if (Array.isArray(parsed)) return parsed
    }
  } catch {}
  return []
}

export function saveCart(cart: CartItem[]) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  } catch {}
}

function isConsultPrice(price?: string): boolean {
  return (price || '').trim().toLowerCase() === 'sob consulta'
}

function parseBRL(price?: string): number {
  if (!price || isConsultPrice(price)) return 0
  const cleaned = price.replace(/[^\d,]/g, '').replace(',', '.')
  const n = parseFloat(cleaned)
  return Number.isFinite(n) ? n : 0
}

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function addDaysISO(days: number): string {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + days)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function formatDateBR(isoDate: string): string {
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  return `${parts[2]}/${parts[1]}/${parts[0]}`
}

function showCartToast(message: string) {
  let toast = document.getElementById('global-cart-toast')
  if (!toast) {
    toast = document.createElement('div')
    toast.id = 'global-cart-toast'
    toast.style.cssText = 'position:fixed;top:84px;right:20px;z-index:10002;background:#3d2518;color:#fff8f0;padding:10px 16px;border-radius:12px;font-weight:600;box-shadow:0 10px 24px rgba(0,0,0,0.22);transition:opacity 0.2s;pointer-events:none;'
    document.body.appendChild(toast)
  }
  toast.textContent = message
  toast.style.opacity = '1'
  window.setTimeout(() => {
    if (toast) toast.style.opacity = '0'
  }, 2400)
}

function ensureCartStyles() {
  if (document.getElementById('global-cart-styles')) return
  const style = document.createElement('style')
  style.id = 'global-cart-styles'
  style.textContent = `
    .gc-overlay {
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
    .gc-box {
      width: 100%;
      max-width: 520px;
      max-height: 92vh;
      overflow-y: auto;
      background: #fff8f0;
      color: #3d2518;
      border-radius: 18px;
      padding: 24px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
      display: grid;
      gap: 12px;
    }
    .gc-box input,
    .gc-box textarea,
    .gc-box select {
      width: 100%;
      padding: 9px 12px;
      border-radius: 10px;
      border: 1px solid rgba(90, 58, 40, 0.24);
      font-family: inherit;
      font-size: 0.94rem;
      background: #fff;
    }
  `
  document.head.appendChild(style)
}

export function addToCart(item: Doce, qty = 1) {
  const cart = getCart()
  const addQty = Math.max(1, Math.floor(qty) || 1)
  const existing = cart.find((c) => c.id === item.id)
  if (existing) {
    existing.quantity += addQty
    existing.price = item.price
    existing.minNoticeDays = item.minNoticeDays
    existing.prontaEntrega = item.prontaEntrega
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: addQty,
      minNoticeDays: item.minNoticeDays,
      prontaEntrega: item.prontaEntrega,
    })
  }
  saveCart(cart)
  renderCartButton()
  showCartToast(`"${item.name}" adicionado ao carrinho!`)
}

export function renderCartButton() {
  const cart = getCart()
  const totalQty = cart.reduce((s, c) => s + c.quantity, 0)
  const subtotal = cart.reduce((s, c) => s + parseBRL(c.price) * c.quantity, 0)
  const hasConsult = cart.some((c) => isConsultPrice(c.price))

  let btn = document.getElementById('comidas-cart-fab') as HTMLButtonElement | null
  if (!btn) {
    btn = document.createElement('button')
    btn.id = 'comidas-cart-fab'
    btn.type = 'button'
    btn.style.cssText = 'position:fixed;bottom:24px;left:24px;z-index:9990;display:inline-flex;align-items:center;gap:10px;padding:12px 18px;border-radius:999px;border:none;background:#3d2518;color:#fff8f0;font-weight:700;font-size:0.95rem;box-shadow:0 12px 28px rgba(0,0,0,0.28);cursor:pointer;font-family:inherit;'
    btn.addEventListener('click', openCartModal)
    document.body.appendChild(btn)
  }

  if (totalQty === 0) {
    btn.style.display = 'none'
    return
  }

  btn.style.display = 'inline-flex'
  if (subtotal > 0 && hasConsult) {
    btn.textContent = `Carrinho (${totalQty}) · ${formatBRL(subtotal)} + consulta`
  } else if (subtotal > 0) {
    btn.textContent = `Carrinho (${totalQty}) · ${formatBRL(subtotal)}`
  } else if (hasConsult) {
    btn.textContent = `Carrinho (${totalQty}) · Sob consulta`
  } else {
    btn.textContent = `Carrinho (${totalQty})`
  }
}

export function openCartModal() {
  ensureCartStyles()
  document.getElementById('comidas-cart-overlay')?.remove()

  const overlay = document.createElement('div')
  overlay.id = 'comidas-cart-overlay'
  overlay.className = 'gc-overlay'

  const renderBody = () => {
    const cart = getCart()
    const catalog = getCatalog()
    // Atualiza metadados mais recentes do catálogo (preço / prazo mínimo)
    const enriched = cart.map((c) => {
      const fresh = catalog.find((d) => d.id === c.id)
      return fresh
        ? { ...c, price: fresh.price, minNoticeDays: fresh.minNoticeDays, prontaEntrega: fresh.prontaEntrega }
        : c
    })

    const subtotal = enriched.reduce((s, c) => s + parseBRL(c.price) * c.quantity, 0)
    const hasConsult = enriched.some((c) => isConsultPrice(c.price))
    const maxNoticeDays = enriched.reduce((max, c) => {
      if (c.prontaEntrega) return max
      return Math.max(max, typeof c.minNoticeDays === 'number' ? c.minNoticeDays : 0)
    }, 0)
    const canProntaEntrega = enriched.length > 0 && enriched.every((c) => Boolean(c.prontaEntrega))
    const minDateIso = addDaysISO(maxNoticeDays)

    overlay.innerHTML = `
      <div class="gc-box" role="dialog" aria-modal="true" aria-label="Seu carrinho">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h2 style="margin:0;font-size:1.3rem;">Seu carrinho</h2>
          <button type="button" id="cart-close" class="btn btn-secondary" style="padding:4px 10px;font-size:0.85rem;">Fechar</button>
        </div>

        ${enriched.length === 0 ? `
          <p style="margin:12px 0;opacity:0.75;">Seu carrinho está vazio. Adicione itens em Comidas para montar seu pedido!</p>
          <a href="/cardapio" class="btn btn-primary" style="justify-content:center;">Ver cardápio</a>
        ` : `
          <div style="display:grid;gap:8px;max-height:220px;overflow-y:auto;padding-right:2px;">
            ${enriched.map((c) => `
              <div style="display:grid;grid-template-columns:48px 1fr auto;align-items:center;gap:10px;padding:8px;border-radius:12px;background:#fff;border:1px solid rgba(90,58,40,0.14);">
                <img src="${escapeHtml(c.image)}" alt="" style="width:48px;height:48px;object-fit:cover;border-radius:8px;" onerror="this.src='/imagens/logo.jpeg'" />
                <div>
                  <strong style="font-size:0.95rem;">${escapeHtml(c.name)}</strong>
                  <div style="font-size:0.83rem;opacity:0.78;">
                    ${c.price ? escapeHtml(c.price) : 'Sob consulta'}
                    ${!c.prontaEntrega && typeof c.minNoticeDays === 'number' && c.minNoticeDays > 0 ? ` · Mín. ${c.minNoticeDays} dia${c.minNoticeDays === 1 ? '' : 's'}` : ''}
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <button type="button" class="js-cart-dec" data-id="${escapeHtml(c.id)}" style="width:28px;height:28px;border-radius:999px;border:1px solid rgba(90,58,40,0.25);background:#fff;cursor:pointer;font-weight:700;">-</button>
                  <strong style="min-width:18px;text-align:center;">${c.quantity}</strong>
                  <button type="button" class="js-cart-inc" data-id="${escapeHtml(c.id)}" style="width:28px;height:28px;border-radius:999px;border:1px solid rgba(90,58,40,0.25);background:#fff;cursor:pointer;font-weight:700;">+</button>
                  <button type="button" class="js-cart-rm" data-id="${escapeHtml(c.id)}" title="Remover" style="margin-left:2px;border:none;background:transparent;color:#b91c1c;cursor:pointer;font-weight:700;">✕</button>
                </div>
              </div>
            `).join('')}
          </div>

          <div style="padding-top:8px;border-top:1px solid rgba(90,58,40,0.15);display:grid;gap:2px;">
            <div style="display:flex;justify-content:space-between;font-size:1.08rem;font-weight:700;">
              <span>Subtotal</span>
              <span>${subtotal > 0 ? formatBRL(subtotal) : 'Sob consulta'}${subtotal > 0 && hasConsult ? ' + sob consulta' : ''}</span>
            </div>
            ${hasConsult ? `<small style="color:#8a4f1b;">* Inclui item(ns) com valor sob consulta — confirmamos o total no WhatsApp.</small>` : ''}
            ${maxNoticeDays > 0 ? `<small style="color:#9e2f4b;">* Prazo mínimo de <strong>${maxNoticeDays} dia${maxNoticeDays === 1 ? '' : 's'} de antecedência</strong> (a partir de ${formatDateBR(minDateIso)}).</small>` : ''}
          </div>

          <form id="cart-checkout-form" style="display:grid;gap:10px;margin-top:2px;">
            <label style="display:grid;gap:4px;font-size:0.88rem;">
              <strong>Recebimento</strong>
              <select id="cart-delivery">
                <option value="retirada">Retirada no local</option>
                <option value="entrega">Entrega</option>
              </select>
            </label>
            <label id="cart-address-wrap" style="display:none;gap:4px;font-size:0.88rem;">
              <strong>Endereço de entrega</strong>
              <input type="text" id="cart-address" placeholder="Rua, número, bairro e ponto de referência" />
            </label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <label style="display:grid;gap:4px;font-size:0.88rem;">
                <strong>Tipo</strong>
                <select id="cart-mode">
                  ${canProntaEntrega ? '<option value="pronta-entrega">Pronta entrega (hoje)</option>' : ''}
                  <option value="encomenda">Sob encomenda</option>
                </select>
              </label>
              <label id="cart-date-wrap" style="display:grid;gap:4px;font-size:0.88rem;">
                <strong>Data desejada</strong>
                <input type="date" id="cart-date" min="${minDateIso}" value="${minDateIso}" />
              </label>
            </div>
            <label style="display:grid;gap:4px;font-size:0.88rem;">
              <strong>Seu nome</strong>
              <input type="text" id="cart-name" placeholder="Ex.: Maria" required />
            </label>
            <label style="display:grid;gap:4px;font-size:0.88rem;">
              <strong>Observações (opcional)</strong>
              <textarea id="cart-notes" rows="2" placeholder="Sabor, tema, horário de retirada, recado..."></textarea>
            </label>
            <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:4px;">
              <button type="button" id="cart-clear" class="btn btn-secondary" style="padding:8px 14px;">Limpar</button>
              <button type="submit" class="btn btn-whatsapp" style="flex:1;justify-content:center;padding:10px 16px;">Enviar pedido no WhatsApp</button>
            </div>
          </form>
        `}
      </div>
    `

    overlay.querySelector('#cart-close')?.addEventListener('click', () => overlay.remove())
    overlay.querySelector('#cart-clear')?.addEventListener('click', () => {
      saveCart([])
      renderCartButton()
      renderBody()
    })

    const deliverySelect = overlay.querySelector<HTMLSelectElement>('#cart-delivery')
    const addressWrap = overlay.querySelector<HTMLElement>('#cart-address-wrap')
    const addressInput = overlay.querySelector<HTMLInputElement>('#cart-address')
    const syncDelivery = () => {
      const isEntrega = deliverySelect?.value === 'entrega'
      if (addressWrap) addressWrap.style.display = isEntrega ? 'grid' : 'none'
      if (addressInput) addressInput.required = isEntrega
    }
    deliverySelect?.addEventListener('change', syncDelivery)
    syncDelivery()

    const modeSelect = overlay.querySelector<HTMLSelectElement>('#cart-mode')
    const dateWrap = overlay.querySelector<HTMLElement>('#cart-date-wrap')
    const syncMode = () => {
      if (!dateWrap || !modeSelect) return
      dateWrap.style.display = modeSelect.value === 'pronta-entrega' ? 'none' : 'grid'
    }
    modeSelect?.addEventListener('change', syncMode)
    syncMode()

    overlay.querySelectorAll<HTMLButtonElement>('.js-cart-inc').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = getCart().map((c) => (c.id === btn.dataset.id ? { ...c, quantity: c.quantity + 1 } : c))
        saveCart(next)
        renderCartButton()
        renderBody()
      })
    })
    overlay.querySelectorAll<HTMLButtonElement>('.js-cart-dec').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = getCart()
          .map((c) => (c.id === btn.dataset.id ? { ...c, quantity: c.quantity - 1 } : c))
          .filter((c) => c.quantity > 0)
        saveCart(next)
        renderCartButton()
        renderBody()
      })
    })
    overlay.querySelectorAll<HTMLButtonElement>('.js-cart-rm').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = getCart().filter((c) => c.id !== btn.dataset.id)
        saveCart(next)
        renderCartButton()
        renderBody()
      })
    })

    overlay.querySelector('#cart-checkout-form')?.addEventListener('submit', (e) => {
      e.preventDefault()
      const delivery = deliverySelect?.value === 'entrega' ? 'Entrega' : 'Retirada no local'
      const address = addressInput?.value.trim() || ''
      const mode = modeSelect?.value || 'encomenda'
      const dateIso = overlay.querySelector<HTMLInputElement>('#cart-date')?.value || ''
      const customerName = overlay.querySelector<HTMLInputElement>('#cart-name')?.value.trim() || ''
      const notes = overlay.querySelector<HTMLTextAreaElement>('#cart-notes')?.value.trim() || ''

      if (mode !== 'pronta-entrega' && dateIso && dateIso < minDateIso) {
        alert(`Este pedido precisa de pelo menos ${maxNoticeDays} dia(s) de antecedência (a partir de ${formatDateBR(minDateIso)}).`)
        return
      }

      const lines = [
        "Olá, Tete Cake's! Gostaria de fazer o seguinte pedido:",
        '',
        ...enriched.map((c) => `• ${c.quantity}x *${c.name}*${c.price ? ` (${c.price})` : ''}`),
      ]
      if (subtotal > 0) {
        lines.push('', `*Subtotal:* ${formatBRL(subtotal)}${hasConsult ? ' + item(ns) sob consulta' : ''}`)
      } else {
        lines.push('', '*Valor:* Sob consulta')
      }
      lines.push(`*Tipo:* ${mode === 'pronta-entrega' ? 'Pronta entrega (hoje)' : 'Sob encomenda'}`)
      if (mode !== 'pronta-entrega' && dateIso) lines.push(`*Data desejada:* ${formatDateBR(dateIso)}`)
      lines.push(`*Recebimento:* ${delivery}`)
      if (delivery === 'Entrega' && address) lines.push(`*Endereço:* ${address}`)
      if (customerName) lines.push(`*Nome:* ${customerName}`)
      if (notes) lines.push(`*Observações:* ${notes}`)
      lines.push('', 'Aguardo a confirmação!')

      const url = `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(lines.join('\n'))}`
      window.open(url, '_blank', 'noopener,noreferrer')
    })
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove()
  })

  renderBody()
  document.body.appendChild(overlay)
}
