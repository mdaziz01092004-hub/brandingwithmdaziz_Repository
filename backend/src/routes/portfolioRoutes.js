import express from 'express';
import * as portfolioController from '../controllers/portfolioController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Portfolio endpoints
router.post('/', authMiddleware, portfolioController.createPortfolio);
router.get('/', portfolioController.getAllPortfolio);
router.get('/:id', portfolioController.getPortfolioById);
router.put('/:id', authMiddleware, portfolioController.updatePortfolio);
router.delete('/:id', authMiddleware, portfolioController.deletePortfolio);

export default router;
