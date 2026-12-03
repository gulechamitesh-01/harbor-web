import { createOrder, type Order, type OrderLine } from './api'

const lines = new Map<string, number>()

export function addToCart(sku: string, quantity = 1): void {
  lines.set(sku, (lines.get(sku) ?? 0) + quantity)
}

export function cartLines(): OrderLine[] {
  return [...lines].map(([sku, quantity]) => ({ sku, quantity }))
}

/** Sends the cart as an order and empties it. */
export async function checkout(customerId: string): Promise<Order> {
  const order = await createOrder(customerId, cartLines())
  lines.clear()
  return order
}
