import express from 'express';
import { getSettingByKey, upsertSetting } from '../controllers/settingsController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/:key', (req, res, next) => {
  if (req.params.key === 'adminEmails') {
    return authMiddleware(req, res, next);
  }
  next();
}, getSettingByKey);
router.put('/:key', authMiddleware, upsertSetting);

export default router;
