import type { Order } from './api'
import { escapeHtml, formatCents } from './format'

const NAMES: Record<string, string> = {
  'rope-10m': 'Rope, 10 m',
  'anchor-small': 'Small anchor',
  'life-vest': 'Life vest',
  'deck-lamp': 'Deck lamp',
}

/** The order summary a customer sees after checkout. */
export function renderOrderSummary(order: Order): string {
  const rows = order.lines
    .map((l) => `<li>${l.quantity} x ${escapeHtml(NAMES[l.sku] ?? l.sku)}</li>`)
    .join('')
  return [
    `<section class="order" data-status="${order.status}">`,
    `<h2>Order ${escapeHtml(order.id)}</h2>`,
    `<ul>${rows}</ul>`,
    `<p class="total">Total ${formatCents(order.totalCents)}</p>`,
    `</section>`,
  ].join('')
}
