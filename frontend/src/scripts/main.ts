import { renderDoces, renderDoceDetail, applyTextOverrides, loadRemoteData } from './catalog'
import { applyInlineTextOverrides, initInlineEditor } from './inline-editor'
import { renderCartButton } from './cart'

const header = document.querySelector<HTMLElement>('.header')
const mobileBottomNav = document.querySelector<HTMLElement>('.mobile-bottom-nav')
const scrollProgressBar = document.getElementById('tc-scroll-progress')
const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle')
const mobileMenu = document.querySelector<HTMLElement>('.mobile-menu')
const currentPath = window.location.pathname.split('/').pop() || 'index.html'
const revealItems = document.querySelectorAll<HTMLElement>('.reveal')
const galleryItems = document.querySelectorAll<HTMLImageElement | HTMLAnchorElement>('.js-lightbox')

// --- Header scroll + progress bar + mobile bottom nav visibility (aparece só ao rolar para baixo)
function updateHeader() {
  if (header) {
    if (window.scrollY > 20) header.classList.add('scrolled')
    else header.classList.remove('scrolled')
  }
  if (scrollProgressBar) {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100))
    scrollProgressBar.style.width = `${pct}%`
  }
  if (mobileBottomNav) {
    const show = window.scrollY > 180
    mobileBottomNav.classList.toggle('visible', show)
    document.body.classList.toggle('has-bottom-nav', show)
  }
}

window.addEventListener('scroll', updateHeader, { passive: true })
updateHeader()

// --- Mobile menu
function toggleMenu(open: boolean) {
  if (!menuToggle || !mobileMenu) return
  menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false')
  mobileMenu.classList.toggle('open', open)
  document.body.style.overflow = open ? 'hidden' : ''
}

menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'false'
  toggleMenu(open)
})

mobileMenu?.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => toggleMenu(false))
})

// --- Active nav
document.querySelectorAll<HTMLAnchorElement>('.js-nav').forEach((a) => {
  const href = a.getAttribute('href')?.split('/').pop()
  if (href === currentPath || (currentPath === '' && href === 'index.html') || (currentPath === 'index.html' && href === 'index.html')) {
    a.setAttribute('aria-current', 'page')
  }
})

// --- Reveal on scroll
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  )

  revealItems.forEach((el) => io.observe(el))
} else {
  revealItems.forEach((el) => el.classList.add('in'))
}

// --- Lightbox
let lightbox: HTMLDivElement | null = null
let currentIndex = 0

function buildLightbox() {
  if (lightbox) return
  lightbox = document.createElement('div')
  lightbox.className = 'lightbox'
  lightbox.setAttribute('role', 'dialog')
  lightbox.setAttribute('aria-modal', 'true')
  lightbox.setAttribute('aria-label', 'Galeria ampliada')
  lightbox.innerHTML = `
    <button class="lightbox-btn lightbox-close" aria-label="Fechar galeria">✕</button>
    <button class="lightbox-btn lightbox-prev" aria-label="Foto anterior">‹</button>
    <img src="" alt="" loading="eager" />
    <button class="lightbox-btn lightbox-next" aria-label="Próxima foto">›</button>
  `
  document.body.appendChild(lightbox)

  lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox)
  lightbox.querySelector('.lightbox-prev')?.addEventListener('click', () => showImage(currentIndex - 1))
  lightbox.querySelector('.lightbox-next')?.addEventListener('click', () => showImage(currentIndex + 1))
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox() })
}

function showImage(index: number) {
  if (!lightbox || galleryItems.length === 0) return
  currentIndex = (index + galleryItems.length) % galleryItems.length
  const src = galleryItems[currentIndex].getAttribute('data-full') || galleryItems[currentIndex].getAttribute('src') || ''
  const alt = galleryItems[currentIndex].getAttribute('alt') || ''
  const img = lightbox.querySelector('img')
  if (img) { img.src = src; img.alt = alt; }
  lightbox.classList.add('active')
  document.body.style.overflow = 'hidden'
}

function closeLightbox() {
  lightbox?.classList.remove('active')
  document.body.style.overflow = ''
}

if (galleryItems.length) {
  buildLightbox()
  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => showImage(i))
    item.setAttribute('role', 'button')
    item.setAttribute('tabindex', '0')
    item.addEventListener('keydown', (e) => { const k = (e as KeyboardEvent).key; if (k === 'Enter' || k === ' ') showImage(i) })
  })

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('active')) return
    const k = (e as KeyboardEvent).key
    if (k === 'Escape') closeLightbox()
    if (k === 'ArrowRight') showImage(currentIndex + 1)
    if (k === 'ArrowLeft') showImage(currentIndex - 1)
  })
}

// --- Catalog + text overrides (render local imediatamente e atualiza se o Supabase estiver ativo)
renderDoces()
renderDoceDetail()
applyTextOverrides()
applyInlineTextOverrides()
initInlineEditor()
renderCartButton()

loadRemoteData().then((res) => {
  if (res.source === 'supabase') {
    renderDoces()
    renderDoceDetail()
    applyTextOverrides()
    applyInlineTextOverrides()
  }
})
