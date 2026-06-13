/**
 * ProjectCategory Controller
 * Handles project category-related API requests
 */
import ProjectCategory from '../models/ProjectCategory.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const createCategory = async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      throw new ValidationError('Category name is required');
    }

    const category = await ProjectCategory.create({ name: name.trim() });
    res.status(201).json({
      success: true,
      data: category,
      message: 'Category created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await ProjectCategory.findAll();
    res.status(200).json({
      success: true,
      data: categories,
      total: categories.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await ProjectCategory.findById(id);

    if (!category) {
      throw new NotFoundError('Category not found');
    }

    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name || !name.trim()) {
      throw new ValidationError('Category name is required');
    }

    const category = await ProjectCategory.findById(id);

    if (!category) {
      throw new NotFoundError('Category not found');
    }

    const updatedCategory = await ProjectCategory.update(id, { name: name.trim() });
    res.status(200).json({
      success: true,
      data: updatedCategory,
      message: 'Category updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await ProjectCategory.findById(id);

    if (!category) {
      throw new NotFoundError('Category not found');
    }

    await ProjectCategory.delete(id);
    res.status(200).json({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
