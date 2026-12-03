/** The shapes harbor-api returns. Keep the names the same as over there. */
export interface OrderLine {
  sku: string
  quantity: number
}

export interface Order {
  id: string
  customerId: string
  lines: OrderLine[]
  status: 'open' | 'paid' | 'shipped' | 'cancelled'
  totalCents: number
}

const BASE = '/api'

export async function fetchOrder(id: string): Promise<Order> {
  const res = await fetch(`${BASE}/orders/${encodeURIComponent(id)}`)
  if (!res.ok) throw new Error(`Order ${id}: ${res.status}`)
  return (await res.json()) as Order
}

export async function createOrder(customerId: string, lines: OrderLine[]): Promise<Order> {
  const res = await fetch(`${BASE}/orders`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ customerId, lines }),
  })
  if (!res.ok) throw new Error(`New order: ${res.status}`)
  return (await res.json()) as Order
}
