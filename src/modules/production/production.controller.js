import * as service from './production.service.js';
import { wrap } from '../../utils/http.js';
export const listProduction = wrap(async (req, res) => {
    const result = await service.listProduction({ body: req.body, queryParams: req.query, params: req.params });
    res.status(200).json(result);
});
export const updateProduction = wrap(async (req, res) => {
    const result = await service.updateProduction({ body: req.body, queryParams: req.query, params: req.params });
    res.status(200).json(result);
});
