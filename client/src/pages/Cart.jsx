import { Container, Typography, Table, TableHead, TableBody, TableRow, TableCell, Button, Box, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useCart } from '../context/CartContext';
import { money } from '../utils/format';
import { Link as RouterLink } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (!cart.length) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom>
          Your cart is empty 🛒
        </Typography>
        <Button variant="contained" component={RouterLink} to="/products">
          Browse Products
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Shopping Cart
      </Typography>
      <Table sx={{ mb: 3 }}>
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Quantity</TableCell>
            <TableCell align="right">Total</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {cart.map((item) => (
            <TableRow key={item._id}>
              <TableCell>{item.name}</TableCell>
              <TableCell>{money(item.price)}</TableCell>
              <TableCell>
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  style={{ width: 60, padding: 4 }}
                  onChange={(e) => updateQty(item._id, Number(e.target.value))}
                />
              </TableCell>
              <TableCell align="right">{money(item.price * item.qty)}</TableCell>
              <TableCell>
                <IconButton color="error" onClick={() => removeFromCart(item._id)}>
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">Total: {money(total)}</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button color="error" onClick={clearCart}>
            Clear Cart
          </Button>
          <Button variant="contained" component={RouterLink} to="/checkout">
            Checkout
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
