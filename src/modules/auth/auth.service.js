import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User } from '../../models/User.model.js';
import { fail } from '../../utils/http.js';
export async function login({ body, queryParams, params }) {
    const { email, password } = body;
    if (typeof email !== 'string' || typeof password !== 'string')
        throw fail('Email and password are required');
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || !await bcrypt.compare(password, user.password))
        throw fail('Invalid email or password', 401);
    return { token: jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '8h', algorithm: 'HS256' }), email: user.email };
}
