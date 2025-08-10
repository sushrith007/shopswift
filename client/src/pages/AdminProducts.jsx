import { useEffect, useState } from 'react';
import { Container, Typography, Box, TextField, Button, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import api from '../api/axios';

export default function AdminProducts() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', slug: '', price: 0, category: '', description: '' });

  const load = async () => {
    const { data } = await api.get('/products');
    setItems(data.items);
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    await api.post('/products', { ...form, price: Number(form.price) });
    setForm({ name: '', slug: '', price: 0, category: '', description: '' });
    await load();
  };

  const del = async (id) => {
    await api.delete(`/products/${id}`);
    await load();
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 800 }}>Admin — Products</Typography>

      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', mb: 3 }}>
        <TextField label="Name" value={form.name} onChange={e=> setForm(f=> ({...f, name: e.target.value}))} />
        <TextField label="Slug" value={form.slug} onChange={e=> setForm(f=> ({...f, slug: e.target.value}))} />
        <TextField label="Price" type="number" value={form.price} onChange={e=> setForm(f=> ({...f, price: e.target.value}))} />
        <TextField label="Category" value={form.category} onChange={e=> setForm(f=> ({...f, category: e.target.value}))} />
        <TextField label="Description" value={form.description} onChange={e=> setForm(f=> ({...f, description: e.target.value}))} />
      </Box>
      <Button onClick={create}>Create</Button>

      <Table sx={{ mt: 3 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell><TableCell>Price</TableCell><TableCell>Category</TableCell><TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map(p => (
            <TableRow key={p._id}>
              <TableCell>{p.name}</TableCell>
              <TableCell>${p.price.toFixed(2)}</TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell>
                <Button color="error" onClick={()=> del(p._id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Container>
  );
}
