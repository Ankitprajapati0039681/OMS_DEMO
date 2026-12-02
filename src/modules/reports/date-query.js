import { fail } from '../../utils/http.js';
export function dateQuery({ from, to }) { const query = {}; if (from || to) {
    query.createdAt = {};
    for (const [key, val] of [['$gte', from], ['$lt', to]]) {
        if (!val)
            continue;
        if (typeof val !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(val))
            throw fail('Invalid date');
        const d = new Date(val + 'T00:00:00.000Z');
        if (!Number.isFinite(+d) || d.toISOString().slice(0, 10) !== val)
            throw fail('Invalid date');
        if (key === '$lt')
            d.setUTCDate(d.getUTCDate() + 1);
        query.createdAt[key] = d;
    }
    if (from && to && from > to)
        throw fail('Start date must precede end date');
} return query; }
