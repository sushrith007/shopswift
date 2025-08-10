import { Container, Typography } from '@mui/material';
export default function NotFound() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ fontWeight: 800 }}>404</Typography>
      <Typography>That page doesn’t exist.</Typography>
    </Container>
  );
}
