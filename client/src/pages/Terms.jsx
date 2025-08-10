import { Container, Typography } from "@mui/material";

export default function Terms() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight={900} sx={{ mb: 2 }}>Terms & Conditions</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        By using ShopSwift, you agree to the following terms. These are a summary for convenience.
      </Typography>
      <Typography sx={{ mb: 1 }}><strong>Use of Service:</strong> You must follow all applicable laws and use the site responsibly.</Typography>
      <Typography sx={{ mb: 1 }}><strong>Orders:</strong> We may limit or cancel orders in rare cases (suspected fraud, stock issues, etc.).</Typography>
      <Typography sx={{ mb: 1 }}><strong>Pricing:</strong> Prices and promotions may change without notice.</Typography>
      <Typography sx={{ mb: 1 }}><strong>Content:</strong> Images/descriptions are for guidance; minor variations can occur.</Typography>
      <Typography sx={{ mt: 2 }} color="text.secondary">
        For full legal terms, contact support@shopswift.com.
      </Typography>
    </Container>
  );
}
