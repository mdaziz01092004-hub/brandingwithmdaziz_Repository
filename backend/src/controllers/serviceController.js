/**
 * Service Controller
 * Handles service-related API requests
 */
import Service from '../models/Service.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const createService = async (req, res, next) => {
  try {
    const { title, description, icon, features, price, duration } = req.body;

    if (!title || !description || !icon) {
      throw new ValidationError('Title, description, and icon are required');
    }

    const service = await Service.create(req.body);
    res.status(201).json({
      success: true,
      data: service,
      message: 'Service created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getAllServices = async (req, res, next) => {
  try {
    const services = await Service.findAll();
    res.status(200).json({
      success: true,
      data: services,
      total: services.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getServiceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id);

    if (!service) {
      throw new NotFoundError('Service not found');
    }

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    next(error);
  }
};

export const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id);

    if (!service) {
      throw new NotFoundError('Service not found');
    }

    const updatedService = await Service.update(id, req.body);
    res.status(200).json({
      success: true,
      data: updatedService,
      message: 'Service updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id);

    if (!service) {
      throw new NotFoundError('Service not found');
    }

    await Service.delete(id);
    res.status(200).json({
      success: true,
      message: 'Service deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,
};
