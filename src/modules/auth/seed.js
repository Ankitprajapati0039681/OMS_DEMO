import bcrypt from 'bcryptjs';
import { User } from '../../models/User.model.js';
export async function seedAdmin() { const email = process.env.ADMIN_EMAIL.trim().toLowerCase(); await User.updateOne({ email }, { $setOnInsert: { email, password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12) } }, { upsert: true }); }
