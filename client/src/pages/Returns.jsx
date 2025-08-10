import { Container, Typography, List, ListItem, ListItemText } from "@mui/material";

export default function Returns() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight={900} sx={{ mb: 2 }}>Returns & Refunds</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Not in love? No problem. You can return most items within 30 days of delivery.
      </Typography>
      <List>
        <ListItem><ListItemText primary="Items must be unused and in original packaging." /></ListItem>
        <ListItem><ListItemText primary="Refunds are issued to the original payment method." /></ListItem>
        <ListItem><ListItemText primary="Return shipping may apply unless the item was defective or incorrect." /></ListItem>
        <ListItem><ListItemText primary="Start your return by contacting support@shopswift.com." /></ListItem>
      </List>
    </Container>
  );
}
