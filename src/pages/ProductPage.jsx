import { useEffect, useState } from 'react';
import { Alert, Box, Button, Card, CardContent, CardMedia, Chip, Container, Stack, Table, TableBody, TableCell, TableContainer, TableRow, Typography, Paper } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { useCart } from '../context/CartContext';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { formatPrice } from '../utils/productUtils';

export default function ProductPage() {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError('');
    setProduct(null);

    getProductById(productId, { signal: controller.signal })
      .then(setProduct)
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError.message || 'Не удалось загрузить товар.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [productId, retryKey]);

  if (isLoading) {
    return <Container maxWidth="lg" className="page-container"><LoadingState label="Загружаем товар..." /></Container>;
  }
  if (error) {
    return <Container maxWidth="lg" className="page-container"><ErrorState message={error} onRetry={() => setRetryKey((key) => key + 1)} /></Container>;
  }
  if (!product) {
    return (
      <Container maxWidth="lg" className="page-container">
        <Alert severity="warning" sx={{ mb: 2 }}>Товар не найден. Возможно, такого ID нет в каталоге.</Alert>
        <Button component={Link} to="/catalog" startIcon={<ArrowBackIcon />}>Вернуться в каталог</Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className="page-container">
      <Button component={Link} to="/catalog" startIcon={<ArrowBackIcon />} color="inherit" sx={{ mb: 2 }}>
        Назад в каталог
      </Button>
      <Card className="product-detail-card">
        <CardMedia
          component="img"
          image={product.image}
          srcSet={product.srcSet}
          sizes="(max-width: 767px) 100vw, 50vw"
          alt={product.alt || product.title}
          decoding="async"
          onError={(event) => {
            if (!event.currentTarget.dataset.fallbackApplied && product.fallbackImage) {
              event.currentTarget.dataset.fallbackApplied = 'true';
              event.currentTarget.src = product.fallbackImage;
              event.currentTarget.removeAttribute('srcset');
            }
          }}
          className="product-detail-image"
        />
        <CardContent className="product-detail-content">
          <Typography className="eyebrow">PRODUCT / {product.id.toUpperCase()}</Typography>
          <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>{product.title}</Typography>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ my: 2 }}>
            <Chip label={product.categoryLabel} variant="outlined" />
            <Chip label={product.isAvailable ? 'Доступен для заявки' : 'Временно недоступен'} color={product.isAvailable ? 'success' : 'default'} />
          </Stack>
          <Typography color="text.secondary" sx={{ mb: 3 }}>{product.description}</Typography>
          <Typography variant="h3" component="p" className="detail-price">{formatPrice(product.price)}</Typography>
          <Typography variant="subtitle1" sx={{ mt: 3, mb: 1, fontWeight: 700 }}>Особенности</Typography>
          <Box component="ul" className="feature-list">
            {product.features.map((feature) => <li key={feature}>{feature}</li>)}
          </Box>
          <Typography variant="subtitle1" sx={{ mt: 3, mb: 1, fontWeight: 700 }}>Характеристики</Typography>
          <TableContainer component={Paper} variant="outlined" sx={{ bgcolor: 'background.paper', borderColor: 'divider' }}>
            <Table size="small" aria-label={`Характеристики товара ${product.title}`}>
              <TableBody>
                {product.specs.map(([label, value]) => (
                  <TableRow key={label}>
                    <TableCell component="th" scope="row" sx={{ color: 'text.secondary', width: '42%' }}>{label}</TableCell>
                    <TableCell>{value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
            <Button variant="contained" size="large" onClick={() => addToCart(product)} disabled={!product.isAvailable} startIcon={<ShoppingCartOutlinedIcon />}>
              Добавить в корзину
            </Button>
            <Button component={Link} to={`/order?product=${product.id}`} variant="outlined" color="inherit" size="large">
              Оставить заявку
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
