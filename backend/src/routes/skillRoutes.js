import express from 'express';
import * as skillController from '../controllers/skillController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Skill endpoints
router.post('/', authMiddleware, skillController.createSkill);
router.get('/', skillController.getAllSkills);
router.get('/:id', skillController.getSkillById);
router.put('/:id', authMiddleware, skillController.updateSkill);
router.delete('/:id', authMiddleware, skillController.deleteSkill);

export default router;
