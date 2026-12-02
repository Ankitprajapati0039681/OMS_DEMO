import { Order } from '../../models/Order.model.js';
import { fail } from '../../utils/http.js';
export const loadOrder = async (id) => { const order = await Order.findById(id); if (!order)
    throw fail('Order not found', 404); return order; };
