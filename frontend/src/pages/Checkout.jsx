import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../services/api.js';
export default function Checkout({success}){
 const [params]=useSearchParams(); const [state,setState]=useState(success?'checking':'cancelled'); const [message,setMessage]=useState('Verifying your payment with Stripe...');
 useEffect(()=>{if(!success)return;const id=params.get('session_id');if(!id){setState('failed');setMessage('Stripe session ID is missing.');return;}api(`/stripe/session/${encodeURIComponent(id)}`).then(d=>{if(d.verified){setState('paid');setMessage(`Payment verified by Stripe (${(d.amountTotal/100).toFixed(2)} ${String(d.currency).toUpperCase()}).`);}else{setState('pending');setMessage(`Stripe payment status: ${d.paymentStatus}.`);}}).catch(e=>{setState('failed');setMessage(e.message);});},[success,params]);
 const heading=state==='paid'?'Payment successful':state==='cancelled'?'Checkout cancelled':state==='checking'?'Verifying payment':state==='pending'?'Payment not completed':'Payment verification failed';
 return <main className="auth-wrap"><section className="auth-card checkout-card"><div className="brand-mark">{state==='paid'?'✓':state==='cancelled'?'↩':'…'}</div><h1>{heading}</h1><p className="muted">{message}</p><Link className="btn primary full link-button" to="/">Back to dashboard</Link></section></main>;
}
