import express from 'express';
import * as blogController from '../controllers/blogController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Blog endpoints
router.post('/', authMiddleware, blogController.createBlogPost);
router.get('/', blogController.getAllBlogPosts);
router.get('/slug/:slug', blogController.getBlogPostBySlug);
router.get('/:id', blogController.getBlogPostById);
router.put('/:id', authMiddleware, blogController.updateBlogPost);
router.delete('/:id', authMiddleware, blogController.deleteBlogPost);

export default router;
