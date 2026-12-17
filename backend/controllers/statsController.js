import { storageService } from '../services/storageService.js';

/**
 * Public endpoint: Get homepage global statistics counters
 */
export const getSiteStats = async (req, res, next) => {
  try {
    const stats = await storageService.getSiteStats();
    return res.json({
      success: true,
      items: stats.items,
      map: stats.map
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Admin protected endpoint: Update one or more global statistics counters
 */
export const updateSiteStats = async (req, res, next) => {
  try {
    const { stats } = req.body;

    if (!stats || (typeof stats !== 'object')) {
      return res.status(400).json({
        success: false,
        error: 'Stats payload is required'
      });
    }

    const normalizedUpdates = Array.isArray(stats)
      ? stats
      : Object.entries(stats).map(([key, entry]) => ({
          key,
          ...(entry && typeof entry === 'object' ? entry : { value: entry })
        }));

    if (normalizedUpdates.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'At least one stat entry is required'
      });
    }

    for (const item of normalizedUpdates) {
      const key = String(item?.key || '').trim().toLowerCase();
      const value = item?.value !== undefined ? String(item.value).trim() : '';
      const label = item?.label !== undefined ? String(item.label).trim() : undefined;

      if (!key) {
        return res.status(400).json({
          success: false,
          error: 'Each stat entry must include a valid key'
        });
      }
      if (!value) {
        return res.status(400).json({
          success: false,
          error: `Stat value for '${key}' cannot be empty`
        });
      }
      if (value.length > 40) {
        return res.status(400).json({
          success: false,
          error: `Stat value for '${key}' must be 40 characters or fewer`
        });
      }
      if (label !== undefined && !label) {
        return res.status(400).json({
          success: false,
          error: `Stat label for '${key}' cannot be empty`
        });
      }
      if (label !== undefined && label.length > 80) {
        return res.status(400).json({
          success: false,
          error: `Stat label for '${key}' must be 80 characters or fewer`
        });
      }
    }

    const updatedBy = req.admin?.username || 'admin';
    const updated = await storageService.updateSiteStats(normalizedUpdates, updatedBy);

    return res.json({
      success: true,
      message: 'Site statistics updated successfully',
      items: updated.items,
      map: updated.map
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Admin protected endpoint: Reset one or all global statistics counters to defaults
 */
export const resetSiteStats = async (req, res, next) => {
  try {
    const key = req.body?.key ? String(req.body.key).trim().toLowerCase() : null;
    const updatedBy = req.admin?.username || 'admin';
    const resetResult = await storageService.resetSiteStats(key, updatedBy);

    return res.json({
      success: true,
      message: key ? `Stat '${key}' reset to default` : 'All site statistics reset to defaults',
      items: resetResult.items,
      map: resetResult.map
    });
  } catch (error) {
    next(error);
  }
};
