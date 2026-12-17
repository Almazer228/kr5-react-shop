import { Box, Button, Chip, Container, Paper, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import ProductList from '../components/ProductList';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';

export default function HomePage() {
  const { products, isLoading, error, retry } = useProducts();
  const { addToCart } = useCart();

  return (
    <Container maxWidth="lg" className="page-container">
      <Paper className="hero-panel" elevation={0}>
        <Box className="hero-copy">
          <Chip label="KR5 / REACT SPA" color="primary" variant="outlined" sx={{ alignSelf: 'flex-start' }} />
          <Typography variant="h1" component="h1" className="hero-title">
            Технологии для <Box component="span" className="accent-text">каждого дня.</Box>
          </Typography>
          <Typography color="text.secondary" className="hero-description">
            Учебный интернет-магазин New-Balance. Продолжаем проект из КР1–КР4 и переносим его на React.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button component={Link} to="/catalog" variant="contained" size="large" endIcon={<ArrowForwardIcon />}>
              Перейти в каталог
            </Button>
            <Button component={Link} to="/order" variant="outlined" color="inherit" size="large">
              Оставить заявку
            </Button>
          </Stack>
        </Box>
        <Box className="hero-art" aria-hidden="true">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-symbol">N</div>
          <span className="hero-art-caption">EST. / KR 05</span>
        </Box>
      </Paper>

      <Box className="section-heading">
        <Box>
          <Typography className="eyebrow">SELECTION</Typography>
          <Typography variant="h2" component="h2">Популярные товары</Typography>
        </Box>
        <Button component={Link} to="/catalog" color="inherit" endIcon={<ArrowForwardIcon />}>Весь каталог</Button>
      </Box>

      {isLoading ? <LoadingState label="Загружаем товары..." /> : error ? <ErrorState message={error} onRetry={retry} /> : (
        <ProductList products={products.slice(0, 3)} onAddToCart={addToCart} />
      )}

      <Paper className="info-strip" elevation={0}>
        <Typography variant="body2" color="text.secondary">
          Проект создан в рамках дисциплины «Фронтенд и бэкенд разработка». Данные каталога пока загружаются из mock-JSON, который можно заменить backend API.
        </Typography>
      </Paper>
    </Container>
  );
}
