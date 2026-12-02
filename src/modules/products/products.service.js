import { Product } from '../../models/Product.model.js';
import { fail } from '../../utils/http.js';
import { open } from 'node:fs/promises';
export async function listProducts() { return Product.find().sort({ category: 1, name: 1 }); }
export async function createProduct(body, file) {
  const { name, sku, category, price, description } = body;
  if (price == null || String(price).trim() === '' || !Number.isFinite(Number(price)) || Number(price) < 0) throw fail('Enter a valid price');
  if (file) {
    const handle = await open(file.path, 'r');
    try {
      const b = Buffer.alloc(12); await handle.read(b, 0, 12, 0);
      const valid = (file.mimetype === 'image/jpeg' && b.subarray(0,3).equals(Buffer.from([255,216,255]))) || (file.mimetype === 'image/png' && b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) || (file.mimetype === 'image/webp' && b.toString('ascii',0,4)==='RIFF' && b.toString('ascii',8,12)==='WEBP');
      if (!valid) throw fail('Invalid image content');
    } finally { await handle.close(); }
  }
  return Product.create({ name, sku, category, price: Number(price), description, image: file ? '/uploads/products/' + file.filename : '' });
}
