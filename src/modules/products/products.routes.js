import { Router } from 'express';
import { uploadProduct } from '../../middleware/upload.js';
import * as controller from './products.controller.js';
const router = Router();
router.get('/', controller.list);
router.post('/', uploadProduct, controller.create);
router.put('/:id', uploadProduct, controller.update);
router.delete('/:id', controller.remove);
export default router;
