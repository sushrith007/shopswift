// client/src/pages/Wishlist.jsx
import { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
  Box,
  Snackbar,
  Alert,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { imgUrl } from '../utils/media';
import { money } from '../utils/format';

export default function Wishlist() {
  const { wishlist, addToCart, removeFromWishlist, clearWishlist } = useCart();
  const [toast, setToast] = useState({ open: false, msg: '', severity: 'success' });

  const onAdd = (p) => {
    addToCart(p, 1);
    setToast({ open: true, msg: 'Added to cart', severity: 'success' });
  };

  const onRemove = (id) => {
    removeFromWishlist(id);
    setToast({ open: true, msg: 'Removed from wishlist', severity: 'info' });
  };

  if (!wishlist.length) {
    return (
      <Container sx={{ py: 6, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Wishlist</Typography>
        <Typography color="text.secondary">Your wishlist is empty ❤️</Typography>
        <Button
          component={RouterLink}
          to="/products"
          variant="contained"
          sx={{ mt: 3 }}
        >
          Browse products
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>My Wishlist</Typography>
        <Button variant="text" color="inherit" onClick={clearWishlist}>
          Clear all
        </Button>
      </Box>

      <Grid container spacing={3}>
        {wishlist.map((p) => {
          const id = p._id || p.id;
          const image = imgUrl(p.images?.[0]);
          return (
            <Grid item key={id} xs={12} sm={6} md={4} lg={3}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="180"
                  image={image}
                  alt={p.name}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = '/pwa-512.png'; }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" noWrap>{p.name}</Typography>
                  {typeof p.price === 'number' && (
                    <Typography variant="body2" color="text.secondary">
                      {money(p.price)}
                    </Typography>
                  )}
                </CardContent>
                <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                  <Button component={RouterLink} to={`/products/${id}`} size="small">
                    View
                  </Button>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button size="small" onClick={() => onAdd(p)}>Add to Cart</Button>
                    <Button size="small" variant="outlined" onClick={() => onRemove(id)}>
                      Remove
                    </Button>
                  </Box>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Snackbar
        open={toast.open}
        autoHideDuration={2200}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToast((t) => ({ ...t, open: false }))}
          severity={toast.severity}
          sx={{ width: '100%' }}
        >
          {toast.msg}
        </Alert>
      </Snackbar>
    </Container>
  );
}
