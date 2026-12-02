import { Router } from 'express';
import * as controller from './production.controller.js';
const router = Router();
router.get('/', controller.listProduction);
router.patch('/:id', controller.updateProduction);
export default router;
