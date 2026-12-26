export interface OrderCreatedEvent { type: 'order_created'; data: { orderId: string; tableNumber: string; items: { name: string; quantity: number; subtotal: number }[]; total: number } }
export interface OrderConfirmedEvent { type: 'order_confirmed'; data: { orderId: string; tableNumber: string; items: { name: string; quantity: number; specialInstructions: string|null }[]; confirmedBy: string } }
export interface ItemStatusUpdatedEvent { type: 'item_status_updated'; data: { orderId: string; itemId: string; status: string } }
export interface OrderReadyEvent { type: 'order_ready'; data: { orderId: string } }
export interface CustomerOrderConfirmedEvent { type: 'order_confirmed'; data: { orderId: string; status: 'confirmed'; estimatedTime: number } }
export interface CustomerOrderRejectedEvent { type: 'order_rejected'; data: { orderId: string; status: 'cancelled'; reason: string } }
export type OrderChannelEvent = OrderCreatedEvent
export type KitchenChannelEvent = OrderConfirmedEvent | ItemStatusUpdatedEvent | OrderReadyEvent
export type CustomerChannelEvent = CustomerOrderConfirmedEvent | CustomerOrderRejectedEvent