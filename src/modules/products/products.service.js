import { Product } from '../../models/Product.model.js';
import { fail } from '../../utils/http.js';
import { open, unlink } from 'node:fs/promises';
import path from 'node:path';
import { uploadDir } from '../../middleware/upload.js';
import mongoose from 'mongoose';

export async function listProducts() { return Product.find().sort({ category: 1, name: 1, _id: 1 }); }

function productFields(body) {
  const { name, sku, category, price, description } = body;
  if (![name, sku, category].every(v => typeof v === 'string' && v.trim())) throw fail('Product name, SKU and category are required');
  if (price == null || !['string', 'number'].includes(typeof price) || String(price).trim() === '' || !Number.isFinite(Number(price)) || Number(price) < 0) throw fail('Enter a valid price');
  if (description != null && typeof description !== 'string') throw fail('Enter a valid description');
  return { name, sku, category, price: Number(price), description: description || '' };
}

async function validateImage(file) {
  if (!file) return;
  const handle = await open(file.path, 'r');
  try {
    const b = Buffer.alloc(12); await handle.read(b, 0, 12, 0);
    const valid = (file.mimetype === 'image/jpeg' && b.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) || (file.mimetype === 'image/png' && b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) || (file.mimetype === 'image/webp' && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP');
    if (!valid) throw fail('Invalid image content');
  } finally { await handle.close(); }
}

function checkId(id) {
  if (!mongoose.isObjectIdOrHexString(id)) throw fail('Invalid product ID');
}

// Only remove files created by the catalog uploader, never arbitrary paths.
async function removeImage(image) {
  const match = typeof image === 'string' && image.match(/^\/uploads\/products\/([0-9a-f-]{36}\.(?:jpg|png|webp))$/i);
  if (!match) return;
  try { await unlink(path.join(uploadDir, match[1])); }
  catch (err) { if (err.code !== 'ENOENT') console.error('Could not remove product image:', err.message); }
}

function productError(err) {
  if (err.code === 11000) return fail('A product with this SKU already exists', 409);
  return err;
}

export async function createProduct(body, file) {
  const fields = productFields(body);
  await validateImage(file);
  try { return await Product.create({ ...fields, image: file ? '/uploads/products/' + file.filename : '' }); }
  catch (err) { throw productError(err); }
}

export async function updateProduct(id, body, file) {
  checkId(id);
  const fields = productFields(body);
  await validateImage(file);
  const updates = { ...fields, ...(file ? { image: '/uploads/products/' + file.filename } : {}) };
  // Return the previous image atomically so simultaneous edits cannot delete the wrong upload.
  let previous;
  try { previous = await Product.findByIdAndUpdate(id, { $set: updates }, { runValidators: true, new: false }); }
  catch (err) { throw productError(err); }
  if (!previous) throw fail('Product not found', 404);
  if (file) await removeImage(previous.image);
  return { message: 'Product updated successfully', id };
}

export async function deleteProduct(id) {
  checkId(id);
  const product = await Product.findByIdAndDelete(id);
  if (!product) throw fail('Product not found', 404);
  // Orders store product snapshots. Removing a catalog item never deletes orders.
  await removeImage(product.image);
  return { message: 'Product deleted successfully', id };
}
