/**
 * Skill Controller
 * Handles skill-related API requests
 */
import Skill from '../models/Skill.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const createSkill = async (req, res, next) => {
  try {
    const { category, name } = req.body;

    if (!category || !name) {
      throw new ValidationError('Category and name are required');
    }

    const skill = await Skill.create(req.body);
    res.status(201).json({
      success: true,
      data: skill,
      message: 'Skill created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getAllSkills = async (req, res, next) => {
  try {
    const skills = await Skill.findAll();
    res.status(200).json({
      success: true,
      data: skills,
      total: skills.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getSkillById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const skill = await Skill.findById(id);

    if (!skill) {
      throw new NotFoundError('Skill not found');
    }

    res.status(200).json({
      success: true,
      data: skill,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSkill = async (req, res, next) => {
  try {
    const { id } = req.params;
    const skill = await Skill.findById(id);

    if (!skill) {
      throw new NotFoundError('Skill not found');
    }

    const updatedSkill = await Skill.update(id, req.body);
    res.status(200).json({
      success: true,
      data: updatedSkill,
      message: 'Skill updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSkill = async (req, res, next) => {
  try {
    const { id } = req.params;
    const skill = await Skill.findById(id);

    if (!skill) {
      throw new NotFoundError('Skill not found');
    }

    await Skill.delete(id);
    res.status(200).json({
      success: true,
      message: 'Skill deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createSkill,
  getAllSkills,
  getSkillById,
  updateSkill,
  deleteSkill,
};
