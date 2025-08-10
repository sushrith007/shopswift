// client/src/pages/Checkout.jsx
import { useEffect, useState } from 'react';
import {
  Container, Typography, TextField, Button, Box, Paper, Alert, Snackbar, Divider
} from '@mui/material';
import { useCart } from '../context/CartContext';
import { money } from '../utils/format';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

// ---- helpers for notifications ----
async function requestNotificationPermissionOnce() {
  if (!('Notification' in window)) return;
  if (localStorage.getItem('shopswift_notif_requested')) return;
  try {
    await Notification.requestPermission();
  } finally {
    localStorage.setItem('shopswift_notif_requested', '1');
  }
}

async function showLocalNotification(title, body) {
  if (!('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  // Prefer SW notification so it also works when PWA is installed
  if ('serviceWorker' in navigator) {
    const reg = await navigator.serviceWorker.getRegistration();
    if (reg?.showNotification) {
      reg.showNotification(title, {
        body,
        icon: '/pwa-192.png',
        badge: '/pwa-192.png',
      });
      return;
    }
  }
  // Fallback
  new Notification(title, { body, icon: '/pwa-192.png' });
}

function PaymentSection({ disabled, onPaid }) {
  const stripe = useStripe();
  const elements = useElements();
  const [err, setErr] = useState('');
  const [pending, setPending] = useState(false);

  const pay = async () => {
    if (!stripe || !elements || disabled) return;
    setErr('');
    setPending(true);
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: window.location.origin + '/orders' },
      redirect: 'if_required',
    });
    setPending(false);

    if (error) {
      setErr(error.message || 'Payment failed');
      return;
    }
    const ok =
      paymentIntent &&
      ['succeeded', 'processing', 'requires_capture'].includes(paymentIntent.status);
    if (!ok) {
      setErr('Payment not completed. Please try again.');
      return;
    }
    onPaid(paymentIntent);
  };

  return (
    <Paper sx={{ p: 3, flex: 1, minWidth: 320 }}>
      <Typography variant="h6" gutterBottom>Payment</Typography>
      <PaymentElement />
      {err && <Alert severity="error" sx={{ mt: 2 }}>{err}</Alert>}
      <Button variant="contained" onClick={pay} disabled={pending || disabled} sx={{ mt: 2 }}>
        {pending ? 'Processing…' : 'Pay'}
      </Button>
    </Paper>
  );
}

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '' });
  const [error, setError] = useState('');
  const [toast, setToast] = useState(false);
  const [clientSecret, setClientSecret] = useState(null);
  const [loadingIntent, setLoadingIntent] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  useEffect(() => { requestNotificationPermissionOnce(); }, []);

  // Create PI when we have items + an email
  useEffect(() => {
    (async () => {
      setClientSecret(null);
      if (!cart.length || !form.email) return;
      try {
        setLoadingIntent(true);
        const items = cart.map(c => ({ name: c.name, price: c.price, qty: c.qty }));
        const { data } = await api.post('/payments/intent', { items, receiptEmail: form.email });
        setClientSecret(data.clientSecret);
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingIntent(false);
      }
    })();
  }, [cart, form.email]);

  const createOrder = async (paymentIntent) => {
    const items = cart.map(c => ({
      product: c._id,
      name: c.name,
      price: c.price,
      qty: c.qty,
      image: c.image || '',
    }));
    await api.post('/orders', {
      items,
      subtotal: total,
      shipping: form,
      payment: paymentIntent ? { id: paymentIntent.id, status: paymentIntent.status } : undefined,
    });
  };

  const onPaid = async (paymentIntent) => {
    try {
      await createOrder(paymentIntent);

      // UI feedback
      setToast(true);
      showLocalNotification('Order placed 🎉', 'Your order was placed successfully.');

      // Clear cart and redirect after a short delay so snackbar is visible
      clearCart();
      setTimeout(() => {
        navigate('/orders', { state: { placed: true } });
      }, 2000);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create order after payment.');
    }
  };

  if (!cart.length) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h5">Your cart is empty 🛒</Typography>
      </Container>
    );
  }

  const shippingValid = form.name && form.email && form.address && form.city && form.zip;

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight={800}>Checkout</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
        {/* Shipping Info */}
        <Paper sx={{ p: 3, flex: 1, minWidth: 320 }}>
          <Typography variant="h6" gutterBottom>Shipping Details</Typography>
          <TextField fullWidth label="Full Name" name="name" value={form.name} onChange={handleChange} sx={{ mb: 2 }} />
          <TextField fullWidth label="Email" name="email" type="email" value={form.email} onChange={handleChange} sx={{ mb: 2 }} />
          <TextField fullWidth label="Address" name="address" value={form.address} onChange={handleChange} sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField fullWidth label="City" name="city" value={form.city} onChange={handleChange} sx={{ mb: 2 }} />
            <TextField fullWidth label="ZIP Code" name="zip" value={form.zip} onChange={handleChange} sx={{ mb: 2 }} />
          </Box>

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6" gutterBottom>Order Summary</Typography>
          {cart.map((item) => (
            <Box key={item._id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography>{item.name} x {item.qty}</Typography>
              <Typography>{money(item.price * item.qty)}</Typography>
            </Box>
          ))}
          <Typography variant="h6" sx={{ mt: 2 }}>Total: {money(total)}</Typography>
        </Paper>

        {/* Payment */}
        {clientSecret ? (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <PaymentSection disabled={!shippingValid} onPaid={onPaid} />
          </Elements>
        ) : (
          <Paper sx={{ p: 3, flex: 1, minWidth: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              {loadingIntent ? 'Preparing payment…' : 'Enter your email to prepare the payment form.'}
            </Typography>
          </Paper>
        )}
      </Box>

      <Snackbar
        open={toast}
        autoHideDuration={2500}
        onClose={() => setToast(false)}
        message="Order placed successfully!"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Container>
  );
}
