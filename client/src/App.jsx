import { ThemeProvider, CssBaseline, Box, Link as MuiLink } from '@mui/material';
import theme from './theme';
import { BrowserRouter, Routes, Route, Link as RouterLink } from 'react-router-dom';

// Layout Components
import NavBar from './components/NavBar';
import InstallPrompt from './components/InstallPrompt';
import Footer from './components/Footer';
import BottomBar from './components/BottomBar'; // ⬅️ NEW

// Core Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import NotFound from './pages/NotFound';

// Authentication
import Login from './pages/Login';
import Register from './pages/Register';

// Admin Pages
import AdminProducts from './pages/AdminProducts';
import AdminDashboard from './pages/AdminDashboard';

// Route Guards
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

// Extra Info Pages
import About from './pages/About';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Returns from './pages/Returns';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        {/* Accessibility: Skip to main content */}
        <MuiLink
          component={RouterLink}
          to="#main"
          sx={{
            position: 'absolute',
            left: '-9999px',
            top: 'auto',
            width: 1,
            height: 1,
            overflow: 'hidden',
            zIndex: 2000,
            '&:focus': {
              left: 8,
              top: 8,
              width: 'auto',
              height: 'auto',
              p: 1,
              bgcolor: 'background.paper',
              borderRadius: 1,
              boxShadow: 1,
            },
          }}
        >
          Skip to content
        </MuiLink>

        {/* Global Navigation */}
        <NavBar />
        <InstallPrompt />

        {/* Main Content Area (padding bottom for mobile BottomBar) */}
        <Box component="main" id="main" role="main" sx={{ pb: { xs: 9, md: 0 } }}>
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />

            {/* Protected User Pages */}
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              }
            />

            {/* Admin Pages */}
            <Route
              path="/admin/dashboard"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/products"
              element={
                <AdminRoute>
                  <AdminProducts />
                </AdminRoute>
              }
            />

            {/* Extra Information Pages */}
            <Route path="/about" element={<About />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/returns" element={<Returns />} />

            {/* Auth Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* 404 Fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Box>

        {/* Footer */}
        <Footer />
        {/* Mobile Bottom Navigation */}
        <BottomBar />
      </BrowserRouter>
    </ThemeProvider>
  );
}
