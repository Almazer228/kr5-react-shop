import { Alert, Box, Typography } from '@mui/material';
import ProductCard from './ProductCard';

export default function ProductList({ products, onAddToCart, title }) {
  if (products.length === 0) {
    return <Alert severity="info">По заданным параметрам товары не найдены. Измени поиск или фильтр.</Alert>;
  }

  return (
    <Box component="section" aria-label={title || 'Список товаров'}>
      {title && <Typography variant="h5" component="h2" sx={{ mb: 2 }}>{title}</Typography>}
      <Box className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </Box>
    </Box>
  );
}
