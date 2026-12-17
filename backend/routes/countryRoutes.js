import { Router } from 'express';
import {
  getCountries,
  createCountry,
  updateCountry,
  deleteCountry,
  resetCountries
} from '../controllers/countryController.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';

const router = Router();

// Public GET route (supports ?activeOnly=true)
router.get('/', getCountries);

// Admin Protected CRUD routes
router.post('/', requireAdminAuth, createCountry);
router.post('/reset', requireAdminAuth, resetCountries);
router.patch('/:id', requireAdminAuth, updateCountry);
router.delete('/:id', requireAdminAuth, deleteCountry);

export default router;
