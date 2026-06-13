/**
 * Authentication Controller
 * Handles admin authentication
 */
import jwt from 'jsonwebtoken';
import { config } from '../config/environment.js';
import { UnauthorizedError, ValidationError } from '../utils/errors.js';
import { formatResponse } from '../utils/helpers.js';
import Setting from '../models/Setting.js';

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ValidationError('Email and password are required.');
  }

  const adminPassword = process.env.ADMIN_PASSWORD || 'brandingwithmdaziz';
  
  let adminEmailsStr = '';
  try {
    const emailSetting = await Setting.findByKey('adminEmails');
    if (emailSetting && emailSetting.setting_value) {
      adminEmailsStr = emailSetting.setting_value;
    }
  } catch (err) {
    console.error('Failed to read adminEmails setting from DB, using fallback:', err);
  }

  if (!adminEmailsStr) {
    adminEmailsStr = process.env.ADMIN_EMAILS || 'mdaziz01092004@gmail.com';
  }

  const adminEmails = adminEmailsStr.split(',').map(e => e.trim().toLowerCase());
  
  // Guarantee mdaziz01092004@gmail.com (primary admin) is always authorized
  const primaryAdmin = 'mdaziz01092004@gmail.com';
  if (!adminEmails.includes(primaryAdmin)) {
    adminEmails.push(primaryAdmin);
  }

  if (password !== adminPassword) {
    throw new UnauthorizedError('Invalid admin credentials.');
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (!adminEmails.includes(normalizedEmail)) {
    throw new UnauthorizedError('Access denied. This email is not authorized as admin.');
  }

  // Generate JWT
  const token = jwt.sign(
    { role: 'admin', email: normalizedEmail },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );

  res.status(200).json(
    formatResponse(true, { token, email: normalizedEmail }, 'Login successful')
  );
};

export default {
  login
};
