 import express from 'express';
 import {
    getcustomers,
    getcustomersById,
    createcustomers,
    updatecustomers,
    deletecustomersById
 } from '../controllers/customerscontrol.js';

const router = express.Router();

router.get('/', getcustomers);
router.get('/:id', getcustomersById);
router.post('/', createcustomers);
router.put('/:id', updatecustomers);
router.delete('/:id', deletecustomersById);

export default router;

