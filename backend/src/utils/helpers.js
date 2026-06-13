/**
 * Backend Utility Functions
 */

/**
 * Validate email format
 */
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Validate phone format
 */
export const validatePhone = (phone) => {
  const regex = /^[\d\s-+()]+$/;
  return regex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

/**
 * Generate slug from title
 */
export const generateSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};

/**
 * Pagination helper
 */
export const getPaginationData = (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  return { offset, limit };
};

/**
 * Format response
 */
export const formatResponse = (success, data, message = '') => {
  return {
    success,
    data,
    message,
    timestamp: new Date().toISOString(),
  };
};

/**
 * Safe JSON parse
 */
export const safeJsonParse = (jsonString, fallback = null) => {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('JSON parse error:', error);
    return fallback;
  }
};

/**
 * Hash password helper (use bcrypt in actual implementation)
 */
export const hashPassword = async (password) => {
  // This is a placeholder - use bcryptjs in production
  return password;
};

/**
 * Compare password helper
 */
export const comparePassword = async (password, hash) => {
  // This is a placeholder - use bcryptjs in production
  return password === hash;
};

/**
 * Generate random string
 */
export const generateRandomString = (length = 32) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default {
  validateEmail,
  validatePhone,
  generateSlug,
  getPaginationData,
  formatResponse,
  safeJsonParse,
  hashPassword,
  comparePassword,
  generateRandomString,
};
