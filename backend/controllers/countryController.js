import { storageService } from '../services/storageService.js';

export const getCountries = async (req, res, next) => {
  try {
    const activeOnly = req.query.activeOnly === 'true';
    const countries = await storageService.getCountries({ activeOnly });
    return res.json({
      success: true,
      count: countries.length,
      data: countries
    });
  } catch (error) {
    next(error);
  }
};

export const createCountry = async (req, res, next) => {
  try {
    const { name, code, flag, order, isActive } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({
        success: false,
        error: 'Country name is required'
      });
    }

    const cleanName = String(name).trim();
    if (cleanName.length > 60) {
      return res.status(400).json({
        success: false,
        error: 'Country name must be 60 characters or fewer'
      });
    }

    const cleanCode = code ? String(code).trim().toUpperCase().slice(0, 4) : '';
    const cleanFlag = flag ? String(flag).trim() : '';

    const payload = {
      name: cleanName,
      code: cleanCode,
      flag: cleanFlag,
      order: order !== undefined ? Number(order) : 0,
      isActive: isActive !== undefined ? Boolean(isActive) : true
    };

    const created = await storageService.createCountry(payload);
    return res.status(201).json({
      success: true,
      data: created
    });
  } catch (error) {
    next(error);
  }
};

export const updateCountry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = {};

    if (req.body.name !== undefined) {
      const cleanName = String(req.body.name).trim();
      if (!cleanName) {
        return res.status(400).json({
          success: false,
          error: 'Country name cannot be empty'
        });
      }
      if (cleanName.length > 60) {
        return res.status(400).json({
          success: false,
          error: 'Country name must be 60 characters or fewer'
        });
      }
      updateData.name = cleanName;
    }

    if (req.body.code !== undefined) {
      updateData.code = String(req.body.code || '').trim().toUpperCase().slice(0, 4);
    }
    if (req.body.flag !== undefined) {
      updateData.flag = String(req.body.flag || '').trim();
    }
    if (req.body.order !== undefined) {
      updateData.order = Number(req.body.order);
    }
    if (req.body.isActive !== undefined) {
      updateData.isActive = Boolean(req.body.isActive);
    }

    const updated = await storageService.updateCountry(id, updateData);
    if (!updated) {
      return res.status(404).json({
        success: false,
        error: 'Country not found'
      });
    }

    return res.json({
      success: true,
      data: updated
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCountry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await storageService.deleteCountry(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Country not found'
      });
    }

    return res.json({
      success: true,
      message: 'Country removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const resetCountries = async (req, res, next) => {
  try {
    const countries = await storageService.resetCountries();
    return res.json({
      success: true,
      message: 'Countries reset to default list',
      count: countries.length,
      data: countries
    });
  } catch (error) {
    next(error);
  }
};
