import * as service from './orders.service.js';
import { wrap } from '../../utils/http.js';
export const listOrders = wrap(async (req, res) => {
    const result = await service.listOrders({ body: req.body, queryParams: req.query, params: req.params });
    res.status(200).json(result);
});
export const createOrder = wrap(async (req, res) => {
    const result = await service.createOrder({ body: req.body, queryParams: req.query, params: req.params });
    res.status(201).json(result);
});
export const updateStatus = wrap(async (req, res) => {
    const result = await service.updateStatus({ body: req.body, queryParams: req.query, params: req.params });
    res.status(200).json(result);
});
