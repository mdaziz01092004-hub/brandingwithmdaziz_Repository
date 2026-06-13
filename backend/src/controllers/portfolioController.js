/**
 * Portfolio Controller
 * Handles portfolio-related API requests
 */
import Portfolio from '../models/Portfolio.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const createPortfolio = async (req, res, next) => {
  try {
    const { title, description, image, category, technologies, link, client } = req.body;

    if (!title || !description || !image) {
      throw new ValidationError('Title, description, and image are required');
    }

    const portfolio = await Portfolio.create(req.body);
    res.status(201).json({
      success: true,
      data: portfolio,
      message: 'Portfolio item created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getAllPortfolio = async (req, res, next) => {
  try {
    const { category } = req.query;
    const portfolio = await Portfolio.findAll(category);

    res.status(200).json({
      success: true,
      data: portfolio,
      total: portfolio.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getPortfolioById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const portfolio = await Portfolio.findById(id);

    if (!portfolio) {
      throw new NotFoundError('Portfolio item not found');
    }

    res.status(200).json({
      success: true,
      data: portfolio,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePortfolio = async (req, res, next) => {
  try {
    const { id } = req.params;
    const portfolio = await Portfolio.findById(id);

    if (!portfolio) {
      throw new NotFoundError('Portfolio item not found');
    }

    const updatedPortfolio = await Portfolio.update(id, req.body);
    res.status(200).json({
      success: true,
      data: updatedPortfolio,
      message: 'Portfolio item updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deletePortfolio = async (req, res, next) => {
  try {
    const { id } = req.params;
    const portfolio = await Portfolio.findById(id);

    if (!portfolio) {
      throw new NotFoundError('Portfolio item not found');
    }

    await Portfolio.delete(id);
    res.status(200).json({
      success: true,
      message: 'Portfolio item deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createPortfolio,
  getAllPortfolio,
  getPortfolioById,
  updatePortfolio,
  deletePortfolio,
};
