import { storageService } from '../services/storageService.js';

export const getBoards = async (req, res, next) => {
  try {
    const activeOnly = req.query.activeOnly === 'true';
    const boards = await storageService.getBoards({ activeOnly });
    return res.json({
      success: true,
      count: boards.length,
      data: boards
    });
  } catch (error) {
    next(error);
  }
};

export const createBoard = async (req, res, next) => {
  try {
    const { name, description, order, isActive } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({
        success: false,
        error: 'Board name is required'
      });
    }

    const cleanName = String(name).trim();
    if (cleanName.length > 60) {
      return res.status(400).json({
        success: false,
        error: 'Board name must be 60 characters or fewer'
      });
    }

    const payload = {
      name: cleanName,
      description: description ? String(description).trim() : '',
      order: order !== undefined ? Number(order) : 0,
      isActive: isActive !== undefined ? Boolean(isActive) : true
    };

    const created = await storageService.createBoard(payload);
    return res.status(201).json({
      success: true,
      data: created
    });
  } catch (error) {
    next(error);
  }
};

export const updateBoard = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = {};

    if (req.body.name !== undefined) {
      const cleanName = String(req.body.name).trim();
      if (!cleanName) {
        return res.status(400).json({
          success: false,
          error: 'Board name cannot be empty'
        });
      }
      if (cleanName.length > 60) {
        return res.status(400).json({
          success: false,
          error: 'Board name must be 60 characters or fewer'
        });
      }
      updateData.name = cleanName;
    }

    if (req.body.description !== undefined) {
      updateData.description = String(req.body.description || '').trim();
    }
    if (req.body.order !== undefined) {
      updateData.order = Number(req.body.order);
    }
    if (req.body.isActive !== undefined) {
      updateData.isActive = Boolean(req.body.isActive);
    }

    const updated = await storageService.updateBoard(id, updateData);
    if (!updated) {
      return res.status(404).json({
        success: false,
        error: 'Board not found'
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

export const deleteBoard = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await storageService.deleteBoard(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Board not found'
      });
    }

    return res.json({
      success: true,
      message: 'Board removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const resetBoards = async (req, res, next) => {
  try {
    const boards = await storageService.resetBoards();
    return res.json({
      success: true,
      message: 'Boards reset to default list',
      count: boards.length,
      data: boards
    });
  } catch (error) {
    next(error);
  }
};
