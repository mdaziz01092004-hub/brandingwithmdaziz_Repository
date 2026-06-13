import express from 'express';
import * as benefitController from '../controllers/benefitController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/', benefitController.getAllBenefits);
router.get('/:id', benefitController.getBenefitById);
router.post('/', authMiddleware, benefitController.createBenefit);
router.put('/:id', authMiddleware, benefitController.updateBenefit);
router.delete('/:id', authMiddleware, benefitController.deleteBenefit);

export default router;
