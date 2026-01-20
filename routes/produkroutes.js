import express from 'express';
import {
    getproduct,
    getproductById,
    getproductByCategoryId,
    createproduct,
    updateproduct,
    deleteProductById
} from '../controllers/produkcontrol.js';

const router = express.Router();

router.get('/', getproduct);
router.get('/:id', getproductById);
router.get('/category/:categoryId', getproductByCategoryId);
router.post('/', createproduct);
router.put('/:id', updateproduct);
router.delete('/:id', deleteProductById);

export default router;

