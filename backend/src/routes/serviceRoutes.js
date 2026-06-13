import express from 'express';
import * as serviceController from '../controllers/serviceController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Service endpoints
router.post('/', authMiddleware, serviceController.createService);
router.get('/', serviceController.getAllServices);
router.get('/:id', serviceController.getServiceById);
router.put('/:id', authMiddleware, serviceController.updateService);
router.delete('/:id', authMiddleware, serviceController.deleteService);

export default router;
