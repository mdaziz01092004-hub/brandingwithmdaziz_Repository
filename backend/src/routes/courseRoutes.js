import express from 'express';
import * as courseController from '../controllers/courseController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Course endpoints
router.post('/', authMiddleware, courseController.createCourse);
router.get('/', courseController.getAllCourses);
router.get('/:id', courseController.getCourseById);
router.put('/:id', authMiddleware, courseController.updateCourse);
router.delete('/:id', authMiddleware, courseController.deleteCourse);

export default router;
