import { Router } from 'express';
import { uploadProduct } from '../../middleware/upload.js';
import * as controller from './products.controller.js';
const router = Router();
router.get('/', controller.list);
router.post('/', uploadProduct, controller.create);
export default router;
