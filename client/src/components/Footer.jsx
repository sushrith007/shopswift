import { Box, Container, Grid, Typography, Link, IconButton, Stack } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { Facebook, Twitter, Instagram } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box sx={{ bgcolor: "grey.900", color: "white", py: 4, mt: 6 }}>
      <Container>
        <Grid container spacing={4}>
          {/* Brand Info */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" fontWeight={800}>ShopSwift</Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Your trusted partner for all your shopping needs.
            </Typography>
            {/* Social Media Icons */}
            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              <IconButton color="inherit" size="small" aria-label="Facebook">
                <Facebook fontSize="inherit" />
              </IconButton>
              <IconButton color="inherit" size="small" aria-label="Twitter">
                <Twitter fontSize="inherit" />
              </IconButton>
              <IconButton color="inherit" size="small" aria-label="Instagram">
                <Instagram fontSize="inherit" />
              </IconButton>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" fontWeight={800}>Quick Links</Typography>
            <Box sx={{ display: "flex", flexDirection: "column", mt: 1, gap: 0.5 }}>
              <Link component={RouterLink} to="/about" color="inherit" underline="hover">About Us</Link>
              <Link component={RouterLink} to="/terms" color="inherit" underline="hover">Terms & Conditions</Link>
              <Link component={RouterLink} to="/privacy" color="inherit" underline="hover">Privacy Policy</Link>
              <Link component={RouterLink} to="/contact" color="inherit" underline="hover">Contact Us</Link>
              <Link component={RouterLink} to="/faq" color="inherit" underline="hover">FAQ</Link>
              <Link component={RouterLink} to="/returns" color="inherit" underline="hover">Returns & Refunds</Link>
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" fontWeight={800}>Contact</Typography>
            <Typography variant="body2">Email: support@shopswift.com</Typography>
            <Typography variant="body2">Phone: +1 234 567 890</Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Address: 123 Commerce St, Toronto, ON, Canada
            </Typography>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Typography variant="body2" sx={{ textAlign: "center", mt: 4, opacity: 0.8 }}>
          © {new Date().getFullYear()} ShopSwift. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
