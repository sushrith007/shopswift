import { useMemo } from 'react';
import {
  Box,
  Paper,
  BottomNavigation,
  BottomNavigationAction,
  useMediaQuery
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import StorefrontIcon from '@mui/icons-material/Storefront';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import { useTheme } from '@mui/material/styles';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function BottomBar() {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md')); // hide on md+
  const location = useLocation();
  const navigate = useNavigate();
  const { cart } = useCart();
  const { user } = useAuth();

  if (isMdUp) return null;

  // Determine active tab by route
  const value = useMemo(() => {
    if (location.pathname.startsWith('/products')) return 'products';
    if (location.pathname.startsWith('/wishlist')) return 'wishlist';
    if (location.pathname.startsWith('/cart')) return 'cart';
    if (location.pathname.startsWith('/orders')) return 'orders';
    if (location.pathname.startsWith('/login') || location.pathname.startsWith('/register')) return 'account';
    return 'home';
  }, [location.pathname]);

  return (
    <Box sx={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 1300 }}>
      <Paper elevation={8}>
        <BottomNavigation
          showLabels
          value={value}
          onChange={(_, nv) => {
            switch (nv) {
              case 'home': navigate('/'); break;
              case 'products': navigate('/products'); break;
              case 'wishlist': navigate('/wishlist'); break;
              case 'cart': navigate('/cart'); break;
              case 'orders': navigate('/orders'); break;
              case 'account': navigate(user ? '/orders' : '/login'); break;
              default: break;
            }
          }}
        >
          <BottomNavigationAction label="Home" value="home" icon={<HomeIcon />} />
          <BottomNavigationAction label="Shop" value="products" icon={<StorefrontIcon />} />
          <BottomNavigationAction label="Wishlist" value="wishlist" icon={<FavoriteIcon />} />
          <BottomNavigationAction
            label="Cart"
            value="cart"
            icon={<ShoppingCartIcon />}
            // MUI BottomNavigationAction doesn't support badges directly — optional later enhancement
          />
          {user ? (
            <BottomNavigationAction label="Orders" value="orders" icon={<ReceiptLongIcon />} />
          ) : (
            <BottomNavigationAction label="Account" value="account" icon={<PersonIcon />} />
          )}
        </BottomNavigation>
      </Paper>
    </Box>
  );
}
