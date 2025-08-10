import { Container, Typography, List, ListItem, ListItemText } from "@mui/material";

export default function Privacy() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight={900} sx={{ mb: 2 }}>Privacy Policy</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        We respect your privacy. Here’s what we (don’t) do with your data.
      </Typography>
      <List>
        <ListItem><ListItemText primary="We only collect data needed to fulfill your orders and improve your experience." /></ListItem>
        <ListItem><ListItemText primary="We do not sell your personal information." /></ListItem>
        <ListItem><ListItemText primary="We use industry-standard security to protect your data." /></ListItem>
        <ListItem><ListItemText primary="You can request deletion of your account by contacting support." /></ListItem>
      </List>
      <Typography sx={{ mt: 2 }} color="text.secondary">
        Questions? Email support@shopswift.com.
      </Typography>
    </Container>
  );
}
