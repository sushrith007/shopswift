import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import {
  Container, Grid, Box, Typography, Button, TextField, Alert, Chip, Divider,
  IconButton, Tooltip
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useCart } from '../context/CartContext';
import { money } from '../utils/format';
import { imgUrl } from '../utils/media';

export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState('');

  const {
    addToCart,
    wishlist = [],
    addToWishlist,
    removeFromWishlist,
  } = useCart();

  useEffect(() => {
    (async () => {
      try {
        setErr('');
        const { data } = await api.get(`/products/${id}`);
        setP(data);
      } catch (e) {
        setErr(e?.response?.data?.message || e.message || 'Failed to load product');
      }
    })();
  }, [id]);

  if (err) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error">{err}</Alert>
      </Container>
    );
  }

  if (!p) return null;

  const mainImage = imgUrl(p.images?.[0]);
  const wished = wishlist?.some((w) => (w._id || w.id) === p._id);

  return (
    <Container sx={{ py: 6 }}>
      <Grid container spacing={5}>
        {/* Image Section */}
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              aspectRatio: { xs: '4/3', md: '16/10' },
              bgcolor: 'grey.100',
              borderRadius: 3,
              overflow: 'hidden',
              boxShadow: 3
            }}
          >
            <img
              src={mainImage}
              alt={p.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => { e.currentTarget.src = '/pwa-512.png'; }}
            />
          </Box>
        </Grid>

        {/* Details Section */}
        <Grid item xs={12} md={6}>
          <Typography variant="h3" sx={{ fontWeight: 800 }}>{p.name}</Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="h5" color="primary" sx={{ fontWeight: 700 }}>
            {money(p.price)}
          </Typography>

          {p.category && (
            <Chip
              label={p.category}
              color="secondary"
              sx={{ mt: 1, fontWeight: 500 }}
            />
          )}

          <Typography sx={{ my: 3, color: 'text.secondary', lineHeight: 1.6 }}>
            {p.description || 'No description available for this product.'}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2, flexWrap: 'wrap' }}>
            <TextField
              type="number"
              label="Qty"
              value={qty}
              onChange={(e)=> setQty(Math.max(1, Number(e.target.value)))}
              sx={{ width: 120 }}
              inputProps={{ min: 1 }}
            />
            <Button
              onClick={()=> addToCart(p, qty)}
              size="large"
              variant="contained"
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              Add to Cart
            </Button>

            <Tooltip title={wished ? 'Remove from wishlist' : 'Add to wishlist'}>
              <IconButton
                onClick={() =>
                  wished
                    ? removeFromWishlist?.(p._id)
                    : addToWishlist?.(p)
                }
                aria-label="Toggle wishlist"
              >
                {wished ? <FavoriteIcon color="secondary" /> : <FavoriteBorderIcon />}
              </IconButton>
            </Tooltip>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
