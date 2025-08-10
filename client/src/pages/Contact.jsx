import { Container, Typography, TextField, Button, Grid, Paper, Box, Alert } from "@mui/material";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight={900} sx={{ mb: 2 }}>Contact Us</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Questions, feedback, or partnership ideas? We’d love to hear from you.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={800}>Send a Message</Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2, mt: 2 }}>
              <TextField label="Your Name" name="name" value={form.name} onChange={handleChange} />
              <TextField label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
              <TextField label="Message" name="message" value={form.message} multiline rows={4} onChange={handleChange} />
              <Button variant="contained" type="submit">Submit</Button>
              {submitted && <Alert severity="success">Your message has been sent!</Alert>}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: "100%" }}>
            <Typography variant="h6" fontWeight={800}>Support</Typography>
            <Box sx={{ mt: 2 }}>
              <Typography>Email: support@shopswift.com</Typography>
              <Typography>Phone: +1 234 567 890</Typography>
              <Typography sx={{ mt: 1 }}>Hours: Mon–Fri, 9am–5pm (EST)</Typography>
            </Box>
            <Box sx={{ mt: 3, borderRadius: 2, overflow: "hidden" }}>
              <iframe
                title="ShopSwift Map"
                src="https://maps.google.com/maps?q=Toronto%2C%20ON&t=&z=12&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="220"
                style={{ border: 0 }}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
