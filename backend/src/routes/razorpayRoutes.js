
import { Router } from 'express';
import requireAuth from '../middleware/requireAuth.js';

import {
  createRazorpayOrder,
  verifyRazorpayPayment
} from '../controllers/razorpayController.js';

const router = Router();

// Both payment routes require JWT authentication
router.use(requireAuth);

router.post('/create-order', createRazorpayOrder);
router.post('/verify-payment', verifyRazorpayPayment);

export default router;
