import { unlink } from 'node:fs/promises';
import { wrap } from '../../utils/http.js';
import * as service from './products.service.js';

async function withUploadCleanup(req, action) {
  try { return await action(); }
  catch (error) {
    if (req.file) await unlink(req.file.path).catch(err => { if (err.code !== 'ENOENT') console.error(err); });
    throw error;
  }
}

export const list = wrap(async (req, res) => res.json(await service.listProducts()));
export const create = wrap(async (req, res) => {
  const product = await withUploadCleanup(req, () => service.createProduct(req.body, req.file));
  res.status(201).json(product);
});
export const update = wrap(async (req, res) => {
  res.json(await withUploadCleanup(req, () => service.updateProduct(req.params.id, req.body, req.file)));
});
export const remove = wrap(async (req, res) => res.json(await service.deleteProduct(req.params.id)));
