import * as service from './reports.service.js';
import { wrap } from '../../utils/http.js';
export const getReport = wrap(async (req, res) => {
    const result = await service.getReport({ body: req.body, queryParams: req.query, params: req.params });
    res.status(200).json(result);
});
export const exportReport = wrap(async (req, res) => {
    const result = await service.exportReport({ body: req.body, queryParams: req.query, params: req.params });
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="oms-report.xlsx"');
    res.send(result);
});
