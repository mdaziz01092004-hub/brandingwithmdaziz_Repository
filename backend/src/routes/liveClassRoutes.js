import express from 'express';
import * as liveClassController from '../controllers/liveClassController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Live Class routes
router.post('/', authMiddleware, liveClassController.createLiveClass);
router.get('/', liveClassController.getAllLiveClasses);
router.get('/:id', liveClassController.getLiveClassById);
router.put('/:id', authMiddleware, liveClassController.updateLiveClass);
router.delete('/:id', authMiddleware, liveClassController.deleteLiveClass);

export default router;
