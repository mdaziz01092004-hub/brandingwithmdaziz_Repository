import express from 'express';
import * as contactController from '../controllers/contactController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Contact endpoints
router.post('/', contactController.submitContact);
router.get('/', authMiddleware, contactController.getAllContacts);
router.get('/:id', authMiddleware, contactController.getContactById);
router.patch('/:id/read', authMiddleware, contactController.markContactAsRead);
router.delete('/:id', authMiddleware, contactController.deleteContact);

export default router;
