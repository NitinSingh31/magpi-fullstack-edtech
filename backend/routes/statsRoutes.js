import { Router } from 'express';
import {
  getSiteStats,
  updateSiteStats,
  resetSiteStats
} from '../controllers/statsController.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';

const router = Router();

// Public route to retrieve global site stats
router.get('/', getSiteStats);

// Protected admin routes to update or reset global site stats
router.put('/', requireAdminAuth, updateSiteStats);
router.post('/reset', requireAdminAuth, resetSiteStats);

export default router;
