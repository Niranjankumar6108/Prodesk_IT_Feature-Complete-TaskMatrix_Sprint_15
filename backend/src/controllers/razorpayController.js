
import Razorpay from 'razorpay';
import crypto from 'crypto';
import User from '../models/User.js';

const PRICE = 49900; // Rs499 in paise

function getRazorpay() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error('Razorpay keys are not configured');
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret
  });
}

// Create Razorpay order
export async function createRazorpayOrder(req, res) {
  try {
    const razorpay = getRazorpay();

    const order = await razorpay.orders.create({
      amount: PRICE,
      currency: 'INR',
      receipt: `tm_${Date.now()}`,
      notes: {
        userId: String(req.user._id),
        email: req.user.email
      }
    });

    res.status(201).json({
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency
    });

  } catch (error) {
    console.error('Razorpay order error:', error.message);

    res.status(500).json({
      message: 'Unable to create Razorpay order'
    });
  }
}

// Verify payment and activate Pro plan
export async function verifyRazorpayPayment(req, res) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        message: 'Payment verification details are missing'
      });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;

    if (!process.env.RAZORPAY_KEY_ID || !secret) {
      return res.status(503).json({
        message: 'Razorpay is not configured'
      });
    }

    // Verify payment signature
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const expected = Buffer.from(expectedSignature, 'hex');
    const received = Buffer.from(razorpay_signature, 'hex');

    if (
      expected.length !== received.length ||
      !crypto.timingSafeEqual(expected, received)
    ) {
      return res.status(400).json({
        message: 'Invalid payment signature'
      });
    }

    const razorpay = getRazorpay();

    // Fetch actual order and payment from Razorpay
    const order = await razorpay.orders.fetch(razorpay_order_id);
    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    // Verify order ownership and amount
    if (
      String(order.notes?.userId) !== String(req.user._id) ||
      payment.order_id !== order.id ||
      order.amount !== PRICE ||
      order.currency !== 'INR' ||
      payment.amount !== PRICE ||
      payment.currency !== 'INR'
    ) {
      return res.status(403).json({
        message: 'Payment does not belong to this account or order'
      });
    }

    // Only captured payments activate Pro
    if (payment.status !== 'captured') {
      return res.json({
        verified: false,
        paymentStatus: payment.status,
        message: 'Payment is not captured yet'
      });
    }

    // Save Pro subscription in MongoDB
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          plan: 'pro',
          planActivatedAt: new Date(),
          lastPaymentId: payment.id,
          lastPaymentOrderId: order.id
        }
      },
      {
        new: true,
        runValidators: true
      }
    ).select('name email plan planActivatedAt lastPaymentId lastPaymentOrderId');

    if (!updatedUser) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    res.json({
      verified: true,
      paymentStatus: payment.status,
      paymentId: payment.id,
      plan: updatedUser.plan,
      message: 'Payment verified and Pro plan activated successfully'
    });

  } catch (error) {
    console.error('Razorpay verification error:', error.message);

    res.status(400).json({
      message: 'Unable to verify payment'
    });
  }
}
