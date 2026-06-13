/**
 * Course Controller
 * Handles LMS course management API requests
 */
import Course from '../models/Course.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const createCourse = async (req, res, next) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description || !category) {
      throw new ValidationError('Title, description, and category are required');
    }

    const course = await Course.create(req.body);
    res.status(201).json({
      success: true,
      data: course,
      message: 'Course created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getAllCourses = async (req, res, next) => {
  try {
    const courses = await Course.findAll();
    res.status(200).json({
      success: true,
      data: courses,
      total: courses.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getCourseById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);

    if (!course) {
      throw new NotFoundError('Course not found');
    }

    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);

    if (!course) {
      throw new NotFoundError('Course not found');
    }

    const updatedCourse = await Course.update(id, req.body);
    res.status(200).json({
      success: true,
      data: updatedCourse,
      message: 'Course updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);

    if (!course) {
      throw new NotFoundError('Course not found');
    }

    await Course.delete(id);
    res.status(200).json({
      success: true,
      message: 'Course deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
};
