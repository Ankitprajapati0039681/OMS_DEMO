import { Router } from 'express';
import { wrap } from '../../utils/http.js';
import * as s from './payments.service.js';
const router=Router();
router.post('/:id/start',wrap(async(req,res)=>res.json(await s.start(req.params.id))));
router.post('/:id/verify',wrap(async(req,res)=>res.json(await s.verify(req.params.id,req.body))));
router.post('/:id/refresh',wrap(async(req,res)=>res.json(await s.refresh(req.params.id))));
router.post('/:id/offline',wrap(async(req,res)=>res.json(await s.offline(req.params.id,req.body.reference))));
export default router;
