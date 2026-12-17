import { storageService } from '../services/storageService.js';

export const getPricingConfig = async (req, res, next) => {
  try {
    const pricing = await storageService.getPricingConfig();
    return res.json({
      success: true,
      data: pricing
    });
  } catch (error) {
    next(error);
  }
};

export const updatePricingConfig = async (req, res, next) => {
  try {
    const { currencySymbol, curriculums, tiers, commitments } = req.body;

    if (!Array.isArray(curriculums) || curriculums.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'At least one curriculum rate is required'
      });
    }

    if (!Array.isArray(tiers) || tiers.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'At least one educator tier is required'
      });
    }

    if (!Array.isArray(commitments) || commitments.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'At least one weekly commitment option is required'
      });
    }

    const cleanCurrency = String(currencySymbol || '$').trim().slice(0, 6) || '$';

    const cleanCurriculums = curriculums.map((c, idx) => {
      const name = String(c?.name || '').trim();
      const baseRate = Number(c?.baseRate);
      if (!name) {
        throw Object.assign(new Error(`Curriculum #${idx + 1} name cannot be empty`), { statusCode: 400 });
      }
      if (!Number.isFinite(baseRate) || baseRate <= 0) {
        throw Object.assign(new Error(`Hourly rate for "${name}" must be greater than 0`), { statusCode: 400 });
      }
      return {
        key: String(c?.key || name).trim() || `curriculum_${idx + 1}`,
        name,
        tag: String(c?.tag || '').trim(),
        baseRate: Math.round(baseRate * 100) / 100
      };
    });

    const cleanTiers = tiers.map((t, idx) => {
      const name = String(t?.name || '').trim();
      const multiplier = Number(t?.multiplier);
      if (!name) {
        throw Object.assign(new Error(`Educator tier #${idx + 1} name cannot be empty`), { statusCode: 400 });
      }
      if (!Number.isFinite(multiplier) || multiplier < 0.1 || multiplier > 10) {
        throw Object.assign(new Error(`Multiplier for "${name}" must be between 0.1 and 10`), { statusCode: 400 });
      }
      return {
        key: String(t?.key || `tier_${idx + 1}`).trim().toLowerCase(),
        name,
        multiplier: Math.round(multiplier * 100) / 100,
        desc: String(t?.desc || '').trim()
      };
    });

    const cleanCommitments = commitments.map((opt, idx) => {
      const hours = Number(opt?.hours);
      const totalMonth = Number(opt?.totalMonth);
      const discountPercent = Number(opt?.discountPercent ?? 0);
      const label = String(opt?.label || `${hours} hrs / week`).trim();

      if (!Number.isFinite(hours) || hours <= 0) {
        throw Object.assign(new Error(`Weekly hours for package #${idx + 1} must be greater than 0`), { statusCode: 400 });
      }
      if (!Number.isFinite(totalMonth) || totalMonth <= 0) {
        throw Object.assign(new Error(`Monthly hours for "${label}" must be greater than 0`), { statusCode: 400 });
      }
      if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 90) {
        throw Object.assign(new Error(`Discount % for "${label}" must be between 0 and 90`), { statusCode: 400 });
      }
      return {
        hours,
        label,
        totalMonth,
        discountPercent: Math.round(discountPercent * 100) / 100,
        tag: String(opt?.tag || '').trim(),
        popular: Boolean(opt?.popular)
      };
    });

    const updatedBy = req.admin?.username || 'admin';
    const updated = await storageService.updatePricingConfig({
      currencySymbol: cleanCurrency,
      curriculums: cleanCurriculums,
      tiers: cleanTiers,
      commitments: cleanCommitments
    }, updatedBy);

    return res.json({
      success: true,
      message: 'Tuition pricing updated successfully',
      data: updated
    });
  } catch (error) {
    if (error.statusCode === 400) {
      return res.status(400).json({ success: false, error: error.message });
    }
    next(error);
  }
};

export const resetPricingConfig = async (req, res, next) => {
  try {
    const updatedBy = req.admin?.username || 'admin';
    const resetResult = await storageService.resetPricingConfig(updatedBy);
    return res.json({
      success: true,
      message: 'Tuition pricing reset to default rates',
      data: resetResult
    });
  } catch (error) {
    next(error);
  }
};
