import express from 'express';
import * as testimonialController from '../controllers/testimonialController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Testimonial endpoints
router.post('/', authMiddleware, testimonialController.createTestimonial);
router.get('/', testimonialController.getAllTestimonials);
router.get('/:id', testimonialController.getTestimonialById);
router.put('/:id', authMiddleware, testimonialController.updateTestimonial);
router.delete('/:id', authMiddleware, testimonialController.deleteTestimonial);

export default router;
