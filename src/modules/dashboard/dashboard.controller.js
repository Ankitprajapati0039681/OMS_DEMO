import * as service from './dashboard.service.js';
import { wrap } from '../../utils/http.js';
export const getDashboard = wrap(async (req, res) => {
    const result = await service.getDashboard({ body: req.body, queryParams: req.query, params: req.params });
    res.status(200).json(result);
});
