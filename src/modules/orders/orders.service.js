import { Product } from '../../models/Product.model.js';
import { Order } from '../../models/Order.model.js';
import { statuses } from '../../constants/statuses.js';
import { randomUUID } from 'node:crypto';
import { loadOrder } from './order.helpers.js';
import { fail } from '../../utils/http.js';
export async function listOrders({ body, queryParams, params }) {
    const query = {};
    if (queryParams.status) {
        if (!statuses.includes(queryParams.status))
            throw fail('Invalid order status');
        query.status = queryParams.status;
    }
    if (queryParams.paymentStatus) { if (!['Paid','Pending','Unpaid'].includes(queryParams.paymentStatus)) throw fail('Invalid payment status'); if(queryParams.paymentStatus==='Unpaid') query.paymentStatus={$in:['Unpaid',null]}; else query.paymentStatus=queryParams.paymentStatus; }
    if (queryParams.search) {
        const escaped = String(queryParams.search).slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        query.$or = ['orderNumber', 'customer', 'product'].map(k => ({ [k]: { $regex: escaped, $options: 'i' } }));
    }
    return await Order.find(query).sort({ createdAt: -1 });
}
export async function createOrder({ body, queryParams, params }) {
    const { customer, email, quantity, dueDate, notes, productId, paymentMethod = 'Offline' } = body;
    if (!['Online','Offline'].includes(paymentMethod)) throw fail('Invalid payment method');
    if (!productId) throw fail('Select a product from the catalog');
    const selected = await Product.findById(productId);
    if (!selected) throw fail('Product not found', 404);
    const product = selected.name, unitPrice = selected.price;
    const q = Number(quantity), p = Number(unitPrice);
    if (quantity === '' || quantity == null || unitPrice === '' || unitPrice == null || !Number.isInteger(q) || q < 1 || !Number.isFinite(p) || p < 0 || !Number.isFinite(q * p))
        throw fail('Enter a valid quantity and unit price');
    if(paymentMethod==='Online' && Math.round(q*p*100)<100) throw fail('Online payment requires at least ₹1');
    return await Order.create({ orderNumber: 'ORD-' + randomUUID().slice(0, 12).toUpperCase(), customer, email, product, productId: selected._id, productCategory: selected.category, productSku: selected.sku, productDescription:selected.description, paymentMethod, quantity: q, unitPrice: p, total: Math.round(q * p * 100) / 100, dueDate: dueDate || undefined, notes });
}
export async function updateStatus({ body, queryParams, params }) {
    const order = await loadOrder(params.id);
    const allowed = { Booked: ['Cancelled'], 'In Production': ['Cancelled'], Ready: ['Delivered', 'Cancelled'], Delivered: [], Cancelled: [] };
    if (!allowed[order.status].includes(body.status))
        throw fail('Invalid order status transition');
    if(body.status==='Delivered' && order.paymentMethod==='Online' && order.paymentStatus!=='Paid') throw fail('Online payment must be captured before delivery');
    const guard=body.status==='Cancelled'?{paymentStatus:{$nin:['Paid','Pending']},gatewayOrderId:{$in:[null,'']}}:{};
    const updated=await Order.findOneAndUpdate({_id:order._id,status:order.status,...guard},{$set:{status:body.status}},{new:true});
    if(!updated) throw fail('Order changed or payment requires reconciliation before cancellation',409);
    return updated;
}
