import { Router } from 'express';
import * as controller from './orders.controller.js';
const router = Router();
router.get('/', controller.listOrders);
router.post('/', controller.createOrder);
router.patch('/:id/status', controller.updateStatus);
export default router;
