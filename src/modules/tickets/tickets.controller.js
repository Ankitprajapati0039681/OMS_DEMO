import * as service from './tickets.service.js';
import { wrap } from '../../utils/http.js';
export const listTickets = wrap(async (req, res) => {
    const result = await service.listTickets({ body: req.body, queryParams: req.query, params: req.params });
    res.status(200).json(result);
});
export const createTicket = wrap(async (req, res) => {
    const result = await service.createTicket({ body: req.body, queryParams: req.query, params: req.params });
    res.status(201).json(result);
});
export const resolveTicket = wrap(async (req, res) => {
    const result = await service.resolveTicket({ body: req.body, queryParams: req.query, params: req.params });
    res.status(200).json(result);
});
