import { Box, Container, Grid, Typography, Paper } from "@mui/material";

export default function About() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight={900} sx={{ mb: 2 }}>
        About ShopSwift
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        We started ShopSwift with a simple idea: offer great products, a delightful shopping
        experience, and blazing-fast performance — even offline — powered by modern PWA tech.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {[
          { title: "Quality First", desc: "We curate products that meet high standards of durability and design." },
          { title: "Customer Happiness", desc: "Support that actually helps — quick responses and easy returns." },
          { title: "Secure & Private", desc: "Trusted checkout and best practices to protect your data." },
        ].map((f) => (
          <Grid key={f.title} item xs={12} md={4}>
            <Paper sx={{ p: 3, height: "100%" }}>
              <Typography variant="h6" fontWeight={800}>{f.title}</Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>{f.desc}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ p: 3, bgcolor: "grey.100", borderRadius: 2 }}>
        <Typography variant="h6" fontWeight={800}>Our Mission</Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Bring joy to shopping with speed, accessibility, and thoughtful design — on any device,
          for everyone. That’s the ShopSwift promise.
        </Typography>
      </Box>
    </Container>
  );
}
