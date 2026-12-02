import multer from 'multer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { fail } from '../utils/http.js';
export const uploadDir = fileURLToPath(new URL('../../uploads/products/', import.meta.url));
mkdirSync(uploadDir, { recursive: true });
const extensions = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };
export const uploadProduct = multer({
  storage: multer.diskStorage({ destination: uploadDir, filename: (req, file, cb) => cb(null, randomUUID() + extensions[file.mimetype]) }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 5, fieldSize: 10000 },
  fileFilter: (req, file, cb) => extensions[file.mimetype] ? cb(null, true) : cb(fail('Only JPG, PNG and WebP images are allowed'))
}).single('image');
