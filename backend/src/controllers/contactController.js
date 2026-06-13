/**
 * Contact Controller
 * Handles contact form submissions
 */
import Contact from '../models/Contact.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message, phone, company } = req.body;

    if (!name || !email || !message) {
      throw new ValidationError('Name, email, and message are required');
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new ValidationError('Invalid email format');
    }

    const contact = await Contact.create({ name, email, subject, message, phone, company });
    res.status(201).json({
      success: true,
      data: contact,
      message: 'Contact form submitted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.findAll();
    res.status(200).json({
      success: true,
      data: contacts,
      total: contacts.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getContactById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findById(id);

    if (!contact) {
      throw new NotFoundError('Contact not found');
    }

    res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

export const markContactAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findById(id);

    if (!contact) {
      throw new NotFoundError('Contact not found');
    }

    const updatedContact = await Contact.markAsRead(id);
    res.status(200).json({
      success: true,
      data: updatedContact,
      message: 'Contact marked as read',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findById(id);

    if (!contact) {
      throw new NotFoundError('Contact not found');
    }

    await Contact.delete(id);
    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  submitContact,
  getAllContacts,
  getContactById,
  markContactAsRead,
  deleteContact,
};
