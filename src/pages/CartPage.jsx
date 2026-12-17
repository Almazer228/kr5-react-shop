import { useMemo } from 'react';
import {
  Alert, Box, Button, Card, CardContent, CardMedia, Container, Divider, IconButton, Stack, Typography
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { formatPrice } from '../utils/productUtils';

export default function CartPage() {
  const { products, isLoading, error, retry } = useProducts();
  const { cartItems, totalCount, updateQuantity, removeFromCart, clearCart } = useCart();

  const items = useMemo(() => cartItems.map((cartItem) => ({
    ...cartItem,
    product: products.find((product) => product.id === cartItem.productId)
  })).filter((item) => item.product), [cartItems, products]);

  const totalPrice = useMemo(() => items.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 0
  ), [items]);

  return (
    <Container maxWidth="lg" className="page-container">
      <Box className="page-heading">
        <Typography className="eyebrow">CART / 02</Typography>
        <Typography variant="h1" component="h1">Корзина</Typography>
        <Typography color="text.secondary">Проверь товары и количество перед оформлением заявки.</Typography>
      </Box>

      {isLoading ? <LoadingState label="Загружаем корзину..." /> : error ? <ErrorState message={error} onRetry={retry} /> : items.length === 0 ? (
        <PaperEmptyState />
      ) : (
        <Box className="cart-layout">
          <Stack spacing={2}>
            {items.map((item) => (
              <Card key={item.productId} className="cart-item-card">
                <CardMedia
                  component="img"
                  image={item.product.image}
                  alt={item.product.alt || item.product.title}
                  loading="lazy"
                  onError={(event) => {
                    if (!event.currentTarget.dataset.fallbackApplied && item.product.fallbackImage) {
                      event.currentTarget.dataset.fallbackApplied = 'true';
                      event.currentTarget.src = item.product.fallbackImage;
                    }
                  }}
                  className="cart-item-image"
                />
                <CardContent className="cart-item-content">
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" component="h2">{item.product.title}</Typography>
                    <Typography variant="body2" color="text.secondary">{formatPrice(item.product.price)} за штуку</Typography>
                    <Typography variant="subtitle1" sx={{ mt: 1, fontWeight: 700 }}>
                      {formatPrice(item.product.price * item.quantity)}
                    </Typography>
                  </Box>
                  <Stack direction="row" alignItems="center" spacing={1} className="quantity-controls">
                    <IconButton aria-label={`Уменьшить количество ${item.product.title}`} onClick={() => updateQuantity(item.productId, item.quantity - 1)} size="small" color="inherit">
                      <RemoveIcon />
                    </IconButton>
                    <Typography component="span" className="quantity-value">{item.quantity}</Typography>
                    <IconButton aria-label={`Увеличить количество ${item.product.title}`} onClick={() => updateQuantity(item.productId, item.quantity + 1)} size="small" color="inherit">
                      <AddIcon />
                    </IconButton>
                    <IconButton aria-label={`Удалить ${item.product.title}`} onClick={() => removeFromCart(item.productId)} color="error" size="small">
                      <DeleteOutlineIcon />
                    </IconButton>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>

          <Card className="cart-summary-card">
            <CardContent>
              <Typography variant="h5" component="h2" sx={{ mb: 2 }}>Итого</Typography>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                <Typography color="text.secondary">Количество товаров</Typography>
                <Typography>{totalCount}</Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography color="text.secondary">Сумма</Typography>
                <Typography variant="h5" color="primary" fontWeight={700}>{formatPrice(totalPrice)}</Typography>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <Stack spacing={1.25}>
                <Button component={Link} to="/order" variant="contained" fullWidth>Перейти к заявке</Button>
                <Button component={Link} to="/catalog" variant="outlined" color="inherit" fullWidth>Продолжить покупки</Button>
                <Button onClick={clearCart} color="error" variant="text" fullWidth>Очистить корзину</Button>
              </Stack>
            </CardContent>
          </Card>
        </Box>
      )}
    </Container>
  );
}

function PaperEmptyState() {
  return (
    <Box className="empty-cart-state">
      <ShoppingBagOutlinedIcon className="empty-cart-icon" />
      <Typography variant="h5" component="h2">Корзина пока пустая</Typography>
      <Typography color="text.secondary">Добавь товар из каталога — он появится здесь.</Typography>
      <Button component={Link} to="/catalog" variant="contained" sx={{ mt: 1 }}>Открыть каталог</Button>
    </Box>
  );
}
