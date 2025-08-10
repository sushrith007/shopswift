import { useEffect, useState } from 'react';
import api from '../api/axios';
import {
  Box,
  Container,
  Grid,
  TextField,
  MenuItem,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Typography,
  Button,
  Chip,
  Stack,
  IconButton,
  Tooltip,
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { imgUrl } from '../utils/media';
import { useCart } from '../context/CartContext';
import { Link as RouterLink } from 'react-router-dom';
import { money } from '../utils/format';

export default function Products() {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [cats, setCats] = useState([]);
  const [items, setItems] = useState([]);

  const {
    addToCart,
    wishlist = [],
    addToWishlist,
    removeFromWishlist,
  } = useCart();

  const load = async () => {
    const { data } = await api.get('/products', { params: { q, category } });
    setItems(data.items);
  };

  useEffect(() => {
    load();
    (async () => {
      try {
        const { data } = await api.get('/products/categories');
        setCats(data.categories || []);
      } catch (_) {}
    })();
  }, []);

  const isWished = (id) => wishlist?.some((w) => (w._id || w.id) === id);

  return (
    <Container sx={{ py: 4 }}>
      {/* Search + Filter Row (stacks on mobile) */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3, alignItems: 'center' }}>
        <TextField
          label="Search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load()}
          fullWidth
        />
        <TextField
          select
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          sx={{ minWidth: { xs: '100%', sm: 200 } }}
        >
          <MenuItem value="">All</MenuItem>
          {cats.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </TextField>
        <Button variant="contained" onClick={load} fullWidth sx={{ maxWidth: { sm: 160 } }}>
          Apply
        </Button>
      </Stack>

      {/* Product Cards */}
      <Grid container spacing={3}>
        {items.map((p) => {
          const wished = isWished(p._id);
          return (
            <Grid item key={p._id} xs={12} sm={6} md={4} lg={3}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: 3,
                  '&:hover': { boxShadow: 6, transform: 'translateY(-4px)' },
                  transition: 'all 0.2s ease-in-out',
                }}
              >
                <CardMedia
                  component="img"
                  height="180"
                  image={imgUrl(p.images?.[0])}
                  alt={p.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = '/pwa-512.png';
                  }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" noWrap>
                    {p.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {money(p.price)}
                  </Typography>
                  {p.category && <Chip label={p.category} size="small" />}
                </CardContent>
                <CardActions sx={{ justifyContent: 'space-between' }}>
                  <Box>
                    <Button
                      component={RouterLink}
                      to={`/products/${p._id}`}
                      size="small"
                      aria-label="View details"
                    >
                      Details
                    </Button>
                    <Button onClick={() => addToCart(p, 1)} size="small" aria-label="Add to cart">
                      Add
                    </Button>
                  </Box>

                  <Tooltip title={wished ? 'Remove from wishlist' : 'Add to wishlist'}>
                    <IconButton
                      edge="end"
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
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}
