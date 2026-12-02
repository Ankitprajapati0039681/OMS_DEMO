export const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);
export const fail = (message, status = 400) => Object.assign(new Error(message), { status });
