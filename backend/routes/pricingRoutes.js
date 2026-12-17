import { Router } from 'express';
import {
  getPricingConfig,
  updatePricingConfig,
  resetPricingConfig
} from '../controllers/pricingController.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';

const router = Router();

// Public GET route for TuitionCalculator
router.get('/', getPricingConfig);

// Admin Protected update & reset routes
router.put('/', requireAdminAuth, updatePricingConfig);
router.post('/reset', requireAdminAuth, resetPricingConfig);

export default router;
