import express from 'express';
import {
     getcategories,
     getcategoriesById,
     createcategories,
     updatecategories,
     deletecategories
} from '../controllers/categoriescontrol.js';

const router = express.Router();

router.get('/', getcategories);
router.get('/:id', getcategoriesById);
router.post('/', createcategories);
router.put('/:id', updatecategories);
router.delete('/:id', deletecategories);

export default router;

