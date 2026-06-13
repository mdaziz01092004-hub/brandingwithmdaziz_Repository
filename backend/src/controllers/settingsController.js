import Setting from '../models/Setting.js';
import { ValidationError } from '../utils/errors.js';

export const getSettingByKey = async (req, res, next) => {
  const { key } = req.params;
  const setting = await Setting.findByKey(key);

  res.status(200).json({
    success: true,
    data: setting || null,
  });
};

export const upsertSetting = async (req, res, next) => {
  const { key } = req.params;
  const { value } = req.body;

  if (typeof value !== 'string') {
    throw new ValidationError('Setting value must be a string.');
  }

  const setting = await Setting.upsert(key, value.trim());

  res.status(200).json({
    success: true,
    message: 'Setting saved successfully.',
    data: setting,
  });
};
