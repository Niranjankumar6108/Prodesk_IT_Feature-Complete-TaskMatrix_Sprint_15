import { Router } from 'express';
import requireAuth from '../middleware/requireAuth.js';
import { createCheckoutSession, verifyCheckoutSession } from '../controllers/stripeController.js';
const router = Router();
router.use(requireAuth);
router.post('/create-checkout-session', createCheckoutSession);
router.get('/session/:id', verifyCheckoutSession);
export default router;
