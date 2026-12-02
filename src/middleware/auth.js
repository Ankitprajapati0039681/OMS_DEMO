import jwt from 'jsonwebtoken';
export const authenticate = (req, res, next) => { try {
    const token = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];
    req.user = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    next();
}
catch {
    res.status(401).json({ message: 'Please log in again' });
} };
