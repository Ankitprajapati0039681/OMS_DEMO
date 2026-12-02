import * as service from './auth.service.js';
import { wrap } from '../../utils/http.js';
export const login = wrap(async (req, res) => {
    const result = await service.login({ body: req.body, queryParams: req.query, params: req.params });
    res.status(200).json(result);
});
