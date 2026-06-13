/**
 * Testimonial Controller
 * Handles testimonial-related API requests
 */
import Testimonial from '../models/Testimonial.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const createTestimonial = async (req, res, next) => {
  try {
    const { clientName, clientRole, clientCompany, content, rating, image } = req.body;

    if (!clientName || !content || !rating) {
      throw new ValidationError('Client name, content, and rating are required');
    }

    if (rating < 1 || rating > 5) {
      throw new ValidationError('Rating must be between 1 and 5');
    }

    const testimonial = await Testimonial.create(req.body);
    res.status(201).json({
      success: true,
      data: testimonial,
      message: 'Testimonial created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getAllTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.findAll();
    res.status(200).json({
      success: true,
      data: testimonials,
      total: testimonials.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getTestimonialById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const testimonial = await Testimonial.findById(id);

    if (!testimonial) {
      throw new NotFoundError('Testimonial not found');
    }

    res.status(200).json({
      success: true,
      data: testimonial,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTestimonial = async (req, res, next) => {
  try {
    const { id } = req.params;
    const testimonial = await Testimonial.findById(id);

    if (!testimonial) {
      throw new NotFoundError('Testimonial not found');
    }

    if (req.body.rating && (req.body.rating < 1 || req.body.rating > 5)) {
      throw new ValidationError('Rating must be between 1 and 5');
    }

    const updatedTestimonial = await Testimonial.update(id, req.body);
    res.status(200).json({
      success: true,
      data: updatedTestimonial,
      message: 'Testimonial updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTestimonial = async (req, res, next) => {
  try {
    const { id } = req.params;
    const testimonial = await Testimonial.findById(id);

    if (!testimonial) {
      throw new NotFoundError('Testimonial not found');
    }

    await Testimonial.delete(id);
    res.status(200).json({
      success: true,
      message: 'Testimonial deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createTestimonial,
  getAllTestimonials,
  getTestimonialById,
  updateTestimonial,
  deleteTestimonial,
};
