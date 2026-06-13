import express from 'express';
import * as projectCategoryController from '../controllers/projectCategoryController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/', projectCategoryController.getAllCategories);
router.get('/:id', projectCategoryController.getCategoryById);
router.post('/', authMiddleware, projectCategoryController.createCategory);
router.put('/:id', authMiddleware, projectCategoryController.updateCategory);
router.delete('/:id', authMiddleware, projectCategoryController.deleteCategory);

export default router;
