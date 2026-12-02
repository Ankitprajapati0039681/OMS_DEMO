import { Ticket } from '../../models/Ticket.model.js';
import { Order } from '../../models/Order.model.js';
import { fail } from '../../utils/http.js';
export async function listTickets({ body, queryParams, params }) {
    return await Ticket.find().sort({ createdAt: -1 });
}
export async function createTicket({ body, queryParams, params }) {
    const { subject, description, orderNumber, priority } = body;
    if (orderNumber && !await Order.exists({ orderNumber }))
        throw fail('Order number not found');
    return await Ticket.create({ subject, description, orderNumber, priority });
}
export async function resolveTicket({ body, queryParams, params }) {
    const resolution = body.resolution;
    if (typeof resolution !== 'string' || !resolution.trim())
        throw fail('Enter a resolution');
    const ticket = await Ticket.findOneAndUpdate({ _id: params.id, status: 'Open' }, { $set: { status: 'Resolved', resolution: resolution.trim() } }, { new: true, runValidators: true });
    if (!ticket)
        throw fail('Open ticket not found', 404);
    return ticket;
}
