import Stripe from 'stripe';

export async function createCheckoutSession(req, res) {
  if (!process.env.STRIPE_SECRET_KEY) return res.status(503).json({ message: 'Stripe is not configured. Add STRIPE_SECRET_KEY to backend .env.' });
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: req.user.email,
      line_items: [{ price_data: { currency: 'inr', product_data: { name: 'TaskMatrix Pro — Test Plan' }, unit_amount: 49900 }, quantity: 1 }],
      success_url: `${process.env.CLIENT_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/checkout/cancel`
    });
    res.json({ url: session.url });
  } catch (error) { res.status(500).json({ message: 'Unable to start checkout', error: error.message }); }
}

export async function verifyCheckoutSession(req, res) {
  if (!process.env.STRIPE_SECRET_KEY) return res.status(503).json({ message: 'Stripe is not configured' });
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(req.params.id);
    if (session.customer_email && session.customer_email !== req.user.email) return res.status(403).json({ message: 'This checkout session does not belong to your account' });
    res.json({ verified: session.payment_status === 'paid', paymentStatus: session.payment_status, amountTotal: session.amount_total, currency: session.currency });
  } catch (error) { res.status(400).json({ message: 'Unable to verify checkout session', error: error.message }); }
}
