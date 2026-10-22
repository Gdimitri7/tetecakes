export interface Doce {
  id: string
  name: string
  category: string
  description: string
  image: string
  serves?: string
  ingredients?: string
  allergens?: string
  conservation?: string
  active?: boolean
  prontaEntrega?: boolean
}

export const DEFAULT_CATALOG: Doce[] = [
  {
    id: 'classico',
    name: 'O Clássico de Camadas',
    category: 'Brownie',
    description: 'Brownie denso com recheio de brigadeiro branco e preto, finalizado com mini-brownies de chocolate.',
    image: '/imagens/brownie-classico.jpeg',
    active: true,
    prontaEntrega: false,
    serves: '[EXEMPLO: 8 a 10 pessoas]',
    ingredients: '[EXEMPLO: cacau em pó, chocolate meio amargo, manteiga, ovos, açúcar, brigadeiro branco e preto.]',
    allergens: '[EXEMPLO: contém ovos, leite, glúten e derivados de soja. Pode conter traços de castanhas.]',
    conservation: '[EXEMPLO: manter em local fresco e seco, fora da geladeira, por até 5 dias.]'
  },
  {
    id: 'festa',
    name: 'O Brownie de Festa',
    category: 'Brownie',
    description: 'Naked brownie coberto com brigadeiro gourmet, morangos frescos e Kinder Bueno.',
    image: '/imagens/brownie-festa.jpeg',
    active: true,
    prontaEntrega: false,
    serves: '[EXEMPLO: 12 a 15 pessoas]',
    ingredients: '[EXEMPLO: cacau, chocolate, manteiga, morangos, Kinder Bueno, brigadeiro gourmet.]',
    allergens: '[EXEMPLO: contém ovos, leite, glúten e avelã (Kinder Bueno). Pode conter traços de outros frutos secos.]',
    conservation: '[EXEMPLO: consumir em até 3 dias; manter refrigerado por causa dos morangos.]'
  },
  {
    id: 'amor',
    name: 'Mimo de Coração',
    category: 'Brownie',
    description: 'Mini-brownies em formato de coração, com cobertura texturizada de brigadeiro rosa e confeitos delicados.',
    image: '/imagens/brownie-amor.jpeg',
    active: true,
    prontaEntrega: false,
    serves: '[EXEMPLO: 6 a 8 pessoas]',
    ingredients: '[EXEMPLO: cacao, chocolate, leite condensado, corante natural rosa, confeitos.]',
    allergens: '[EXEMPLO: contém ovos, leite e glúten. Pode conter traços de amendoim.]',
    conservation: '[EXEMPLO: manter em local fresco e seco por até 4 dias.]'
  },
  {
    id: 'degustacao',
    name: 'Caixa de Degustação',
    category: 'Brownie',
    description: 'Caixa com mini brownies para provar vários sabores. Perfeita para presentear e compartilhar.',
    image: '/imagens/caixa-degustacao.jpeg',
    active: true,
    prontaEntrega: false,
    serves: '[EXEMPLO: 4 a 6 pessoas]',
    ingredients: '[EXEMPLO: variedade dos sabores Tete Cake\'s em porções individuais.]',
    allergens: '[EXEMPLO: contém ovos, leite e glúten. Consulte sobre outros ingredientes no ato do pedido.]',
    conservation: '[EXEMPLO: consumir em até 4 dias em local fresco e seco.]'
  }
]

export const DEFAULT_TEXTS: Record<string, string> = {
  horario: 'O DIA TODO',
  entrega: '[EXEMPLO: Entregamos em São Luís, em regiões e horários combinados no ato do pedido.]',
  pagamento: 'pix',
  cancelamento: '[EXEMPLO: Pedidos podem ser alterados ou cancelados com até 12 horas de antecedência, sujeitos à política da marca.]',
  docesIntro: 'Encomende pelo WhatsApp e escolha o seu favorito. Novos doces são adicionados pela dona no painel.',
  catalogEmpty: 'Ainda não há doces cadastrados.'
}

const CATALOG_KEY = 'tetecakes:catalog'
const TEXTS_KEY = 'tetecakes:texts'

export function getCatalog(): Doce[] {
  try {
    const saved = localStorage.getItem(CATALOG_KEY)
    if (saved) return JSON.parse(saved) as Doce[]
  } catch {}
  return DEFAULT_CATALOG
}

export function saveCatalog(catalog: Doce[]) {
  try {
    localStorage.setItem(CATALOG_KEY, JSON.stringify(catalog))
  } catch {}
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

function whatsappNumber(): string {
  const el = document.getElementById('wa-number')
  return el?.textContent?.trim() || '5598985515803'
}

function waLink(productName: string): string {
  const number = whatsappNumber()
  const text = `Olá, Tete Cake's! Quero encomendar o ${productName}.`
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}

export function renderDoces(containerId = 'doces-grid') {
  const container = document.getElementById(containerId)
  if (!container) return

  const catalog = getCatalog().filter((d) => d.active !== false)
  const texts = getTexts()

  if (catalog.length === 0) {
    container.innerHTML = `<p class="text-center">${texts.catalogEmpty}</p>`
    return
  }

  const sorted = [...catalog].sort((a, b) => Number(b.prontaEntrega) - Number(a.prontaEntrega))

  container.innerHTML = sorted.map((doce) => `
    <article class="card" data-doce-id="${doce.id}">
      <div class="card-media">
        <img src="${doce.image}" alt="${doce.name}" loading="lazy" width="600" height="450" onerror="this.src='/imagens/logo.jpeg'" />
      </div>
      <div class="card-body">
        <span class="badge">${doce.category}</span>
        ${doce.prontaEntrega ? '<span class="badge" style="background: var(--rosa-morango); color: #fff;">Pronta entrega</span>' : ''}
        <h3 class="card-title">${doce.name}</h3>
        <p>${doce.description}</p>
        <p><strong>${doce.prontaEntrega ? 'Pronta entrega' : 'Sob encomenda'}</strong></p>
        <div class="card-actions">
          <a href="/doce?id=${doce.id}" class="btn btn-secondary">Ver detalhes</a>
          <a href="${waLink(doce.name)}" class="btn btn-primary" target="_blank" rel="noreferrer">Encomendar</a>
        </div>
      </div>
    </article>
  `).join('')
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

  container.innerHTML = `
    <div class="product-layout">
      <div>
        <div class="product-gallery">
          <img src="${doce.image}" alt="${doce.name}" loading="eager" width="800" height="600" onerror="this.src='/imagens/logo.jpeg'" />
        </div>
      </div>
      <div class="product-meta">
        <p class="section-label">${doce.category}</p>
        <h1>${doce.name}</h1>
        <p class="text-sub">${doce.description}</p>
        ${doce.serves ? `<p><strong>Serve aproximadamente ${doce.serves}.</strong></p>` : ''}
        <ul class="meta-list">
          ${doce.ingredients ? `<li><strong>Ingredientes:</strong> ${doce.ingredients}</li>` : ''}
          ${doce.allergens ? `<li><strong>Alergênicos:</strong> ${doce.allergens}</li>` : ''}
          ${doce.conservation ? `<li><strong>Conservação:</strong> ${doce.conservation}</li>` : ''}
        </ul>
        <a href="${waLink(doce.name)}" class="btn btn-whatsapp" target="_blank" rel="noreferrer">Encomendar este doce</a>
        <a href="/doces" class="btn btn-secondary" style="margin-top: var(--space-3);">Voltar para doces</a>
      </div>
    </div>
  `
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
