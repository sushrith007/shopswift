import { useEffect, useState } from "react";
import {
  Box, Button, Card, CardContent, CardMedia, Container, Grid, Typography, TextField,
  Chip, Stack, Rating, Paper
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import api from "../api/axios";
import { imgUrl } from "../utils/media";
import { money } from "../utils/format";

const categories = [
  {
    key: "Electronics",
    title: "Electronics",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=60",
  },
  {
    key: "Home Gadgets",
    title: "Home & Living",
    img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=60",
  },
  {
    key: "Wearables",
    title: "Wearables",
    img: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?auto=format&fit=crop&w=1200&q=60",
  },
  {
    key: "Fitness Tech",
    title: "Fitness Tech",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=60",
  },
];

const reviews = [
  { name: "Ava R.", rating: 5, text: "Super fast delivery and the quality is top-notch. The PWA feels like a native app!" },
  { name: "Jon S.", rating: 4, text: "Checkout was smooth and everything works offline. Great overall!" },
  { name: "Maya K.", rating: 5, text: "Clean design, easy filters, and wishlist is handy. Will shop again!" },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [email, setEmail] = useState("");
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/products", { params: { limit: 8 } });
        setFeatured(data.items || []);
      } catch {/* ignore */}
    })();
  }, []);

  return (
    <>
      {/* Hero Section with Video */}
      <Box sx={{ position: "relative", height: { xs: 320, md: 520 }, overflow: "hidden" }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/pwa-192.png"
          onError={() => setVideoFailed(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        >
          <source src="/showcase.mp4" type="video/mp4" />
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <Box
          sx={{
            position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.4)", color: "white",
            display: "grid", placeItems: "center", textAlign: "center", px: 2
          }}
        >
          <Box>
            <Typography variant="h3" fontWeight={900}>
              Your One-Stop Shop for Tech & Lifestyle
            </Typography>
            <Typography sx={{ mt: 2, maxWidth: 720, mx: "auto" }}>
              Discover premium products at unbeatable prices — fast, secure, and app-like with ShopSwift PWA.
            </Typography>
            <Stack direction="row" spacing={2} sx={{ mt: 3, justifyContent: "center", flexWrap: "wrap" }}>
              <Button variant="contained" component={RouterLink} to="/products" size="large">
                Shop Now
              </Button>
              <Button variant="outlined" component={RouterLink} to="/products" size="large">
                View Offers
              </Button>
            </Stack>
            {videoFailed && (
              <Typography sx={{ mt: 2, opacity: 0.9, fontSize: 14 }}>
                (Heads up: video preview couldn’t load on your device. Everything else works fine.)
              </Typography>
            )}
          </Box>
        </Box>
      </Box>

      {/* Featured Categories */}
      <Container sx={{ py: 6 }}>
        <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>Explore Categories</Typography>
        <Grid container spacing={3}>
          {categories.map((c) => (
            <Grid item xs={12} sm={6} md={3} key={c.key}>
              <Card
                component={RouterLink}
                to={`/products?category=${encodeURIComponent(c.key)}`}
                sx={{ textDecoration: "none" }}
              >
                <CardMedia
                  component="img"
                  height="160"
                  image={c.img}
                  alt={c.title}
                  sx={{ objectFit: "cover" }}
                  onError={(e) => { e.currentTarget.src = "/pwa-512.png"; }}
                />
                <CardContent>
                  <Typography variant="h6" fontWeight={700}>{c.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Shop curated picks in {c.title}.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured Products */}
      <Container sx={{ py: 2 }}>
        <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>Top Picks</Typography>
        <Grid container spacing={3}>
          {featured.map((p) => (
            <Grid item xs={12} sm={6} md={3} key={p._id}>
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={imgUrl(p.images?.[0])}
                  alt={p.name}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = "/pwa-512.png"; }}
                  sx={{ objectFit: "cover" }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" noWrap>{p.name}</Typography>
                  <Chip size="small" label={p.category || "General"} sx={{ my: 1 }} />
                  <Typography variant="body2" color="text.secondary">{money(p.price)}</Typography>
                </CardContent>
                <Box sx={{ display: "flex", gap: 1, p: 2, pt: 0 }}>
                  <Button fullWidth component={RouterLink} to={`/products/${p._id}`} variant="outlined">Details</Button>
                  <Button fullWidth component={RouterLink} to="/products" variant="contained">Shop</Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Reviews / Social Proof */}
      <Box sx={{ bgcolor: "grey.100", py: 6 }}>
        <Container>
          <Typography variant="h4" fontWeight={800} sx={{ mb: 3, textAlign: "center" }}>
            Loved by shoppers like you
          </Typography>
          <Grid container spacing={3}>
            {reviews.map((r, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Paper sx={{ p: 3, height: "100%" }}>
                  <Rating value={r.rating} readOnly sx={{ mb: 1 }} />
                  <Typography sx={{ mb: 1 }}>"{r.text}"</Typography>
                  <Typography variant="body2" color="text.secondary">— {r.name}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Newsletter Signup */}
      <Container sx={{ py: 6, textAlign: "center" }}>
        <Typography variant="h5" fontWeight={900}>Get early access to new drops</Typography>
        <Typography variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
          Subscribe and be the first to know about deals, launches, and tips.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ justifyContent: "center" }}>
          <TextField
            placeholder="Your email"
            size="small"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ minWidth: 280 }}
          />
          <Button variant="contained" onClick={() => setEmail("")}>Subscribe</Button>
        </Stack>
      </Container>
    </>
  );
}
