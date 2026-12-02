import { Router } from 'express';
import * as controller from './reports.controller.js';
const router = Router();
router.get('/', controller.getReport);
router.get('/export', controller.exportReport);
export default router;
