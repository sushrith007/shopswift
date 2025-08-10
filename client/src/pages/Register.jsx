import { Container, Typography, TextField, Box, Button, Alert } from '@mui/material';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');

  const onSubmit = async () => {
    setMsg('');
    try {
      if (!form.name || !form.email || !form.password) {
        setMsg('Please fill all fields');
        return;
      }
      const data = await register(form);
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
        <Typography variant="h4" sx={{ fontWeight: 800 }}>Sign Up</Typography>
      </Box>

      <Box sx={{ display: 'grid', gap: 2 }}>
        <TextField
          label="Name"
          value={form.name}
          onChange={(e)=> setForm(f => ({ ...f, name: e.target.value }))}
        />
        <TextField
          label="Email"
          value={form.email}
          onChange={(e)=> setForm(f => ({ ...f, email: e.target.value }))}
        />
        <TextField
          label="Password"
          type="password"
          value={form.password}
          onChange={(e)=> setForm(f => ({ ...f, password: e.target.value }))}
        />
        {msg && <Alert severity="error">{msg}</Alert>}
        <Button onClick={onSubmit}>Create Account</Button>
      </Box>
    </Container>
  );
}
