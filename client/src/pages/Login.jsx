import { Container, Typography, TextField, Box, Button, Alert } from '@mui/material';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');

  const onSubmit = async () => {
    try {
      const data = await login(form.email, form.password);
      if (data?.token) {
        localStorage.setItem('shopswift_auth', JSON.stringify({ token: data.token }));
      }
      nav('/');
    } catch (e) {
      setMsg(e?.response?.data?.message || e.message);
    }
  };

  return (
    <Container sx={{ py: 4, maxWidth: 520 }}>
      {/* Logo Above Title */}
      <Box sx={{ textAlign: 'center', mb: 2 }}>
        <Box
          component="img"
          src="/pwa-192.png"
          alt="ShopSwift Logo"
          sx={{ width: 60, height: 60, mb: 1 }}
        />
        <Typography variant="h4" sx={{ fontWeight: 800 }}>Login</Typography>
      </Box>

      <Box sx={{ display: 'grid', gap: 2 }}>
        <TextField label="Email" value={form.email} onChange={e=> setForm(f=> ({...f, email: e.target.value}))} />
        <TextField label="Password" type="password" value={form.password} onChange={e=> setForm(f=> ({...f, password: e.target.value}))} />
        {msg && <Alert severity="error">{msg}</Alert>}
        <Button onClick={onSubmit}>Login</Button>
      </Box>
    </Container>
  );
}
