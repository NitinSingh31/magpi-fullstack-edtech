import { Router } from 'express';
import {
  getBoards,
  createBoard,
  updateBoard,
  deleteBoard,
  resetBoards
} from '../controllers/boardController.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';

const router = Router();

// Public GET route (supports ?activeOnly=true)
router.get('/', getBoards);

// Admin Protected CRUD routes
router.post('/', requireAdminAuth, createBoard);
router.post('/reset', requireAdminAuth, resetBoards);
router.patch('/:id', requireAdminAuth, updateBoard);
router.delete('/:id', requireAdminAuth, deleteBoard);

export default router;
