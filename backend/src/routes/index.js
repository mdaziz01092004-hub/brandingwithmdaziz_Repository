/**
 * Main API Routes
 * Aggregates all route modules
 */
import express from 'express';
import serviceRoutes from './serviceRoutes.js';
import portfolioRoutes from './portfolioRoutes.js';
import testimonialRoutes from './testimonialRoutes.js';
import blogRoutes from './blogRoutes.js';
import contactRoutes from './contactRoutes.js';
import settingsRoutes from './settingsRoutes.js';
import authRoutes from './authRoutes.js';
import skillRoutes from './skillRoutes.js';
import courseRoutes from './courseRoutes.js';
import liveClassRoutes from './liveClassRoutes.js';
import projectCategoryRoutes from './projectCategoryRoutes.js';
import benefitRoutes from './benefitRoutes.js';

const router = express.Router();

/**
 * API v1 Routes
 */
router.use('/auth', authRoutes);
router.use('/services', serviceRoutes);
router.use('/portfolio', portfolioRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/blog', blogRoutes);
router.use('/contact', contactRoutes);
router.use('/settings', settingsRoutes);
router.use('/skills', skillRoutes);
router.use('/courses', courseRoutes);
router.use('/live-classes', liveClassRoutes);
router.use('/project-categories', projectCategoryRoutes);
router.use('/benefits', benefitRoutes);

/**
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

export default router;
