import { Order } from '../../models/Order.model.js';
import { loadOrder } from '../orders/order.helpers.js';
import { fail } from '../../utils/http.js';
export async function listProduction({ body, queryParams, params }) {
    return await Order.find({ status: { $nin: ['Cancelled', 'Delivered'] } }).sort({ createdAt: -1 });
}
export async function updateProduction({ body, queryParams, params }) {
    const order = await loadOrder(params.id);
    const next = body.productionStatus;
    const allowed = { Pending: 'In Progress', 'In Progress': 'Completed' };
    if (['Cancelled', 'Delivered'].includes(order.status) || allowed[order.productionStatus] !== next)
        throw fail('Invalid production transition');
    order.productionStatus = next;
    order.status = next === 'Completed' ? 'Ready' : 'In Production';
    return await order.save();
}
