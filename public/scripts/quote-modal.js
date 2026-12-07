// Inline product-page quote modal. DOM-API only (no innerHTML), focus-trap, ESC to close.
// The body is the native GoHighLevel form "Website - Product Quote", prefilled
// with the product name and SPC. GHL saves the lead, runs the "00 Website Form
// Router" workflow and sends the visitor to /thank-you/?form=product.

import { el } from './product-card.js'

const GHL_FORM_ID = 'ZD0TMMek27lHvpG1cOLB'
const GHL_FORM_NAME = 'Website - Product Quote'
const GHL_FORM_HEIGHT = 1500

let activeModal = null
let lastFocused = null

export function openQuoteModal(product) {
  if (activeModal) return // single instance
  lastFocused = document.activeElement

  const overlay = buildOverlay(product)
  document.body.appendChild(overlay)
  document.body.style.overflow = 'hidden'
  activeModal = overlay

  // Focus the first interactive element
  requestAnimationFrame(() => {
    const first = overlay.querySelector('button, iframe')
    if (first) first.focus()
  })

  document.addEventListener('keydown', onKeydown)
}

function closeModal() {
  if (!activeModal) return
  document.removeEventListener('keydown', onKeydown)
  activeModal.remove()
  activeModal = null
  document.body.style.overflow = ''
  if (lastFocused && typeof lastFocused.focus === 'function') {
    try { lastFocused.focus() } catch (_) { /* noop */ }
  }
  lastFocused = null
}

function onKeydown(e) {
  if (!activeModal) return
  if (e.key === 'Escape') {
    e.preventDefault()
    closeModal()
    return
  }
  if (e.key === 'Tab') {
    trapFocus(e)
  }
}

function trapFocus(e) {
  const focusables = activeModal.querySelectorAll(
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )
  if (!focusables.length) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

function buildOverlay(product) {
  const overlay = el('div', {
    class: 'fixed inset-0 z-[100] flex items-stretch justify-center overflow-y-auto bg-charcoal/70 px-0 py-0 sm:items-center sm:px-4 sm:py-8',
    role: 'presentation',
  })

  // Click-outside to close
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal()
  })

  const dialog = el('div', {
    class: 'relative my-auto flex w-full max-w-2xl flex-col overflow-hidden border-y border-gold-500/30 bg-panel sm:rounded sm:border sm:border-gold-500/40',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-labelledby': 'quote-modal-title',
  })
  dialog.addEventListener('click', (e) => e.stopPropagation())

  dialog.appendChild(buildHeader(product))
  dialog.appendChild(buildBody(product))

  overlay.appendChild(dialog)
  return overlay
}

function buildHeader(product) {
  const wrap = el('div', {
    class: 'sticky top-0 z-10 flex items-start gap-4 border-b border-hairline bg-panel px-5 py-4 sm:px-7 sm:py-5',
  })

  // Product thumb
  const images = Array.isArray(product.pics) ? product.pics.map((p) => p.url).filter(Boolean) : []
  const thumb = images[0] || product.thumbPic || 'https://placehold.co/120x120/0f172a/c19b3d?text=BH'
  const thumbWrap = el('div', { class: 'flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded border border-hairline bg-white' })
  thumbWrap.appendChild(el('img', { src: thumb, alt: '', class: 'h-full w-full object-contain p-1', loading: 'lazy' }))
  wrap.appendChild(thumbWrap)

  // Title + meta
  const meta = el('div', { class: 'min-w-0 flex-1' })
  meta.appendChild(el('p', {
    class: 'font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700',
    text: 'Request a Quote',
  }))
  meta.appendChild(el('h2', {
    id: 'quote-modal-title',
    class: 'mt-0.5 truncate font-heading text-base font-bold leading-tight text-charcoal sm:text-lg',
    text: product.prName || 'Product',
  }))
  const ref = product.spc ? `SPC ${product.spc}` : (product.prodEId ? `# ${product.prodEId}` : '')
  if (ref) {
    meta.appendChild(el('p', {
      class: 'mt-0.5 font-mono text-[11px] text-ash',
      text: ref,
    }))
  }
  wrap.appendChild(meta)

  // Close button
  const closeBtn = el('button', {
    type: 'button',
    class: 'flex h-9 w-9 shrink-0 items-center justify-center rounded border border-hairline text-ash transition-colors hover:border-gold-500/40 hover:bg-panel hover:text-gold-700',
    'aria-label': 'Close quote request',
  })
  // X icon (svg via DOM)
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '2')
  svg.setAttribute('class', 'h-4 w-4')
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('stroke-linecap', 'round')
  path.setAttribute('stroke-linejoin', 'round')
  path.setAttribute('d', 'M6 18L18 6M6 6l12 12')
  svg.appendChild(path)
  closeBtn.appendChild(svg)
  closeBtn.addEventListener('click', closeModal)
  wrap.appendChild(closeBtn)

  return wrap
}

function buildBody(product) {
  const body = el('div', { class: 'flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6' })
  try { sessionStorage.setItem('bighorn_lead_form', JSON.stringify({ form: 'product', name: 'quote_modal' })) } catch (_) { /* noop */ }
  const productLabel = [product.prName, product.spc].filter(Boolean).join(' — ').slice(0, 500)
  const params = new URLSearchParams({ website_form: 'product-quote' })
  if (productLabel) params.set('product', productLabel)
  body.appendChild(el('iframe', {
    src: `https://api.leadconnectorhq.com/widget/form/${GHL_FORM_ID}?${params}`,
    id: `inline-${GHL_FORM_ID}`,
    style: `width:100%;height:${GHL_FORM_HEIGHT}px;border:none;border-radius:3px`,
    'data-layout': "{'id':'INLINE'}",
    'data-trigger-type': 'alwaysShow',
    'data-trigger-value': '',
    'data-activation-type': 'alwaysActivated',
    'data-activation-value': '',
    'data-deactivation-type': 'neverDeactivate',
    'data-deactivation-value': '',
    'data-form-name': GHL_FORM_NAME,
    'data-height': String(GHL_FORM_HEIGHT),
    'data-layout-iframe-id': `inline-${GHL_FORM_ID}`,
    'data-form-id': GHL_FORM_ID,
    title: GHL_FORM_NAME,
  }))
  // form_embed.js sizes the iframe and performs the thank-you redirect on the
  // parent page; load it again for each modal so it sees the new iframe.
  const script = el('script', { src: 'https://api.leadconnectorhq.com/js/form_embed.js' })
  body.appendChild(script)
  return body
}
