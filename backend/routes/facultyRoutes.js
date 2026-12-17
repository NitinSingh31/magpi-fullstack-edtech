import { Router } from 'express';
import {
  getFaculty,
  createFaculty,
  updateFaculty,
  deleteFaculty,
  resetFaculty
} from '../controllers/facultyController.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';

const router = Router();

// Public GET route (supports ?activeOnly=true)
router.get('/', getFaculty);

// Admin Protected CRUD routes
router.post('/', requireAdminAuth, createFaculty);
router.post('/reset', requireAdminAuth, resetFaculty);
router.patch('/:id', requireAdminAuth, updateFaculty);
router.delete('/:id', requireAdminAuth, deleteFaculty);

export default router;
