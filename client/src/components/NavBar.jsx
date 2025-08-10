import { useEffect, useState } from 'react';
import {
  AppBar, Toolbar, Typography, Box, IconButton, Badge, Button, Tooltip,
  Drawer, List, ListItemButton, ListItemText, Divider, useMediaQuery
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '@mui/material/styles';

function isStandalone() {
  return (
    window.matchMedia?.('(display-mode: standalone)')?.matches ||
    ('standalone' in navigator && navigator.standalone)
  );
}

export default function NavBar() {
  const { cart, wishlist } = useCart();
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  const [standalone, setStandalone] = useState(isStandalone());
  const [open, setOpen] = useState(false);

  const isAdmin = !!user && String(user.role).toLowerCase() === 'admin';

  useEffect(() => {
    const mq = window.matchMedia?.('(display-mode: standalone)');
    const onChange = (ev) => setStandalone(ev.matches);
    mq?.addEventListener?.('change', onChange);
    return () => mq?.removeEventListener?.('change', onChange);
  }, []);

  const linkStyle = {
    position: 'relative',
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: -2,
      left: 0,
      width: 0,
      height: '2px',
      bgcolor: 'primary.main',
      transition: 'width 0.3s ease',
    },
    '&:hover::after': { width: '100%' },
  };

  const navLinks = [
    { label: 'Products', to: '/products' },
    ...(isAdmin ? [{ label: 'Admin', to: '/admin/dashboard' }] : []),
    ...(user ? [{ label: 'Orders', to: '/orders' }] : []),
    { label: 'About', to: '/about' },
    { label: 'FAQ', to: '/faq' },
  ];

  return (
    <>
      <AppBar
        position="sticky"
        elevation={1}
        sx={{
          backgroundColor: 'background.paper',
          color: 'text.primary',
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        <Toolbar sx={{ gap: 1 }}>
          {/* Mobile hamburger */}
          {!isMdUp && (
            <IconButton edge="start" onClick={() => setOpen(true)} aria-label="Open menu">
              <MenuIcon />
            </IconButton>
          )}

          {/* Logo + Brand */}
          <Box
            component={RouterLink}
            to="/"
            sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit', gap: 1 }}
            aria-label="ShopSwift home"
          >
            <Box component="img" src="/pwa-192.png" alt="ShopSwift Logo" sx={{ width: 36, height: 36, borderRadius: 1 }} />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                background: 'linear-gradient(90deg, #4f46e5, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              ShopSwift
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Desktop links */}
          {isMdUp && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {navLinks.map((l) => (
                <Button key={l.label} component={RouterLink} to={l.to} color="inherit" sx={linkStyle}>
                  {l.label}
                </Button>
              ))}

              {!standalone && (
                <Tooltip title="Install this app">
                  <Button id="install-app-btn" color="inherit" sx={{ ml: 1 }}>
                    Install
                  </Button>
                </Tooltip>
              )}

              {user ? (
                <Button
                  onClick={() => { logout(); navigate('/'); }}
                  color="inherit"
                  sx={linkStyle}
                >
                  Logout
                </Button>
              ) : (
                <>
                  <Button component={RouterLink} to="/login" color="inherit" sx={linkStyle}>
                    Login
                  </Button>
                  <Button component={RouterLink} to="/register" color="inherit" sx={linkStyle}>
                    Sign Up
                  </Button>
                </>
              )}
            </Box>
          )}

          {/* Common icons */}
          <IconButton component={RouterLink} to="/wishlist" color="inherit" aria-label="Wishlist" sx={{ ml: 1 }}>
            <Badge badgeContent={wishlist.length} color="secondary">
              <FavoriteIcon />
            </Badge>
          </IconButton>

          <IconButton component={RouterLink} to="/cart" color="inherit" aria-label="Cart">
            <Badge badgeContent={cart.reduce((s, i) => s + i.qty, 0)} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 270, p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Box component="img" src="/pwa-192.png" alt="ShopSwift Logo" sx={{ width: 32, height: 32 }} />
            <Typography variant="h6" fontWeight={800}>ShopSwift</Typography>
          </Box>
          <Divider sx={{ mb: 1 }} />

          <List>
            {navLinks.map((l) => (
              <ListItemButton key={l.label} component={RouterLink} to={l.to} onClick={() => setOpen(false)}>
                <ListItemText primary={l.label} />
              </ListItemButton>
            ))}

            {!standalone && (
              <ListItemButton
                onClick={() => {
                  document.getElementById('install-app-btn')?.click();
                  setOpen(false);
                }}
              >
                <ListItemText primary="Install App" />
              </ListItemButton>
            )}
          </List>

          <Divider sx={{ my: 1 }} />

          <List>
            {user ? (
              <ListItemButton
                onClick={() => { logout(); setOpen(false); navigate('/'); }}
              >
                <ListItemText primary="Logout" />
              </ListItemButton>
            ) : (
              <>
                <ListItemButton component={RouterLink} to="/login" onClick={() => setOpen(false)}>
                  <ListItemText primary="Login" />
                </ListItemButton>
                <ListItemButton component={RouterLink} to="/register" onClick={() => setOpen(false)}>
                  <ListItemText primary="Sign Up" />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
