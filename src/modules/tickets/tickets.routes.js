import { Router } from 'express';
import * as controller from './tickets.controller.js';
const router = Router();
router.get('/', controller.listTickets);
router.post('/', controller.createTicket);
router.patch('/:id/resolve', controller.resolveTicket);
export default router;
