import { unlink } from 'node:fs/promises';
import { wrap } from '../../utils/http.js';
import * as service from './products.service.js';
export const list = wrap(async (req,res) => res.json(await service.listProducts()));
export const create = wrap(async (req,res) => {
  let product;
  try { product = await service.createProduct(req.body, req.file); }
  catch (error) { if (req.file) await unlink(req.file.path).catch(console.error); throw error; }
  res.status(201).json(product);
});
