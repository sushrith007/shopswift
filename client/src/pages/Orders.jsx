import { useEffect, useState } from 'react';
import { Container, Typography, Paper, Box, CircularProgress, Alert, Chip } from '@mui/material';
import api from '../api/axios';
import { money } from '../utils/format';
import { useLocation } from 'react-router-dom';

function statusChip(status) {
  const map = {
    paid: { color: 'success', label: 'Paid' },
    processing: { color: 'warning', label: 'Processing' },
    pending: { color: 'default', label: 'Pending' },
    failed: { color: 'error', label: 'Failed' },
  };
  const s = map[status] || map.pending;
  return <Chip size="small" color={s.color} label={s.label} />;
}

function etaFrom(createdAt) {
  const d = new Date(createdAt);
  d.setDate(d.getDate() + 5); // naive +5 days
  return d.toLocaleDateString();
}

export default function Orders() {
  const location = useLocation();
  const placed = location.state?.placed;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setError('');
        const { data } = await api.get('/orders/my');
        setOrders(data.orders || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load orders.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight={800}>My Orders</Typography>

      {placed && <Alert severity="success" sx={{ mb: 2 }}>🎉 Order placed successfully!</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {orders.length === 0 ? (
        <Typography variant="h6">No orders found 📦</Typography>
      ) : (
        orders.map((order) => (
          <Paper key={order._id} sx={{ p: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="h6">Order #{order._id.slice(-6).toUpperCase()}</Typography>
              {statusChip(order.paymentStatus)}
            </Box>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Placed on: {new Date(order.createdAt).toLocaleString()} • ETA: {etaFrom(order.createdAt)}
            </Typography>

            {order.items.map((item) => (
              <Box
                key={item._id}
                sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', py: 1 }}
              >
                <Typography>{item.name} x {item.qty}</Typography>
                <Typography>{money(item.price * item.qty)}</Typography>
              </Box>
            ))}

            <Typography variant="h6" sx={{ mt: 2 }}>
              Total: {money(order.subtotal ?? order.total ?? 0)}
            </Typography>
          </Paper>
        ))
      )}
    </Container>
  );
}
