import { storageService } from '../services/storageService.js';

function normalizeTags(rawTags) {
  if (Array.isArray(rawTags)) {
    return rawTags.map(t => String(t || '').trim()).filter(Boolean);
  }
  if (typeof rawTags === 'string') {
    return rawTags.split(',').map(t => t.trim()).filter(Boolean);
  }
  return [];
}

export const getFaculty = async (req, res, next) => {
  try {
    const activeOnly = req.query.activeOnly === 'true';
    const faculty = await storageService.getFaculty({ activeOnly });
    return res.json({
      success: true,
      count: faculty.length,
      data: faculty
    });
  } catch (error) {
    next(error);
  }
};

export const createFaculty = async (req, res, next) => {
  try {
    const {
      name,
      category,
      role,
      degree,
      rating,
      reviews,
      hours,
      avatar,
      tags,
      reviewSnippet,
      parent,
      order,
      isActive
    } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({
        success: false,
        error: 'Educator name is required'
      });
    }

    if (!role || !String(role).trim()) {
      return res.status(400).json({
        success: false,
        error: 'Role or designation is required'
      });
    }

    const payload = {
      name: String(name).trim(),
      category: category ? String(category).trim().toLowerCase() : 'stem',
      role: String(role).trim(),
      degree: degree ? String(degree).trim() : '',
      rating: rating !== undefined && rating !== '' ? Number(rating) : 4.98,
      reviews: reviews !== undefined && reviews !== '' ? Number(reviews) : 50,
      hours: hours ? String(hours).trim() : '1,000+ hrs',
      avatar: avatar ? String(avatar).trim() : '',
      tags: normalizeTags(tags),
      reviewSnippet: reviewSnippet ? String(reviewSnippet).trim() : '',
      parent: parent ? String(parent).trim() : '',
      order: order !== undefined ? Number(order) : 0,
      isActive: isActive !== undefined ? Boolean(isActive) : true
    };

    const created = await storageService.createFaculty(payload);
    return res.status(201).json({
      success: true,
      data: created
    });
  } catch (error) {
    next(error);
  }
};

export const updateFaculty = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = {};

    const stringFields = ['name', 'role', 'degree', 'hours', 'avatar', 'reviewSnippet', 'parent'];
    for (const field of stringFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = String(req.body[field] || '').trim();
      }
    }

    if (updateData.name !== undefined && !updateData.name) {
      return res.status(400).json({
        success: false,
        error: 'Educator name cannot be empty'
      });
    }
    if (updateData.role !== undefined && !updateData.role) {
      return res.status(400).json({
        success: false,
        error: 'Role cannot be empty'
      });
    }

    if (req.body.category !== undefined) {
      updateData.category = String(req.body.category || 'stem').trim().toLowerCase();
    }
    if (req.body.rating !== undefined) {
      updateData.rating = Number(req.body.rating) || 4.98;
    }
    if (req.body.reviews !== undefined) {
      updateData.reviews = Number(req.body.reviews) || 0;
    }
    if (req.body.tags !== undefined) {
      updateData.tags = normalizeTags(req.body.tags);
    }
    if (req.body.order !== undefined) {
      updateData.order = Number(req.body.order);
    }
    if (req.body.isActive !== undefined) {
      updateData.isActive = Boolean(req.body.isActive);
    }

    const updated = await storageService.updateFaculty(id, updateData);
    if (!updated) {
      return res.status(404).json({
        success: false,
        error: 'Educator not found'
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

export const deleteFaculty = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await storageService.deleteFaculty(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Educator not found'
      });
    }

    return res.json({
      success: true,
      message: 'Educator removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const resetFaculty = async (req, res, next) => {
  try {
    const faculty = await storageService.resetFaculty();
    return res.json({
      success: true,
      message: 'Faculty showcase reset to default educators',
      count: faculty.length,
      data: faculty
    });
  } catch (error) {
    next(error);
  }
};
