/**
 * Benefit Controller
 * Handles CRUD operations for benefit cards
 */
import Benefit from '../models/Benefit.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const createBenefit = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      throw new ValidationError('Title and description are required');
    }

    const benefit = await Benefit.create(req.body);
    res.status(201).json({
      success: true,
      data: benefit,
      message: 'Benefit card created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getAllBenefits = async (req, res, next) => {
  try {
    const benefits = await Benefit.findAll();
    res.status(200).json({
      success: true,
      data: benefits,
      total: benefits.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getBenefitById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const benefit = await Benefit.findById(id);

    if (!benefit) {
      throw new NotFoundError('Benefit card not found');
    }

    res.status(200).json({
      success: true,
      data: benefit,
    });
  } catch (error) {
    next(error);
  }
};

export const updateBenefit = async (req, res, next) => {
  try {
    const { id } = req.params;
    const benefit = await Benefit.findById(id);

    if (!benefit) {
      throw new NotFoundError('Benefit card not found');
    }

    const updatedBenefit = await Benefit.update(id, req.body);
    res.status(200).json({
      success: true,
      data: updatedBenefit,
      message: 'Benefit card updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBenefit = async (req, res, next) => {
  try {
    const { id } = req.params;
    const benefit = await Benefit.findById(id);

    if (!benefit) {
      throw new NotFoundError('Benefit card not found');
    }

    await Benefit.delete(id);
    res.status(200).json({
      success: true,
      message: 'Benefit card deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createBenefit,
  getAllBenefits,
  getBenefitById,
  updateBenefit,
  deleteBenefit,
};
