/**
 * LiveClass Controller
 * Handles live class scheduling and updates
 */
import LiveClass from '../models/LiveClass.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const createLiveClass = async (req, res, next) => {
  try {
    const { title, meeting_link, scheduled_time } = req.body;

    if (!title || !meeting_link || !scheduled_time) {
      throw new ValidationError('Title, meeting link, and scheduled time are required');
    }

    const liveClass = await LiveClass.create(req.body);
    res.status(201).json({
      success: true,
      data: liveClass,
      message: 'Live class scheduled successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getAllLiveClasses = async (req, res, next) => {
  try {
    const liveClasses = await LiveClass.findAll();
    res.status(200).json({
      success: true,
      data: liveClasses,
      total: liveClasses.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getLiveClassById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const liveClass = await LiveClass.findById(id);

    if (!liveClass) {
      throw new NotFoundError('Live class not found');
    }

    res.status(200).json({
      success: true,
      data: liveClass,
    });
  } catch (error) {
    next(error);
  }
};

export const updateLiveClass = async (req, res, next) => {
  try {
    const { id } = req.params;
    const liveClass = await LiveClass.findById(id);

    if (!liveClass) {
      throw new NotFoundError('Live class not found');
    }

    const updatedLiveClass = await LiveClass.update(id, req.body);
    res.status(200).json({
      success: true,
      data: updatedLiveClass,
      message: 'Live class updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteLiveClass = async (req, res, next) => {
  try {
    const { id } = req.params;
    const liveClass = await LiveClass.findById(id);

    if (!liveClass) {
      throw new NotFoundError('Live class not found');
    }

    await LiveClass.delete(id);
    res.status(200).json({
      success: true,
      message: 'Live class deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createLiveClass,
  getAllLiveClasses,
  getLiveClassById,
  updateLiveClass,
  deleteLiveClass,
};
