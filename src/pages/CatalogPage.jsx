import { useMemo, useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { filterAndSortProducts } from '../utils/productUtils';

export default function CatalogPage() {
  const { products, isLoading, error, retry } = useProducts();
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');

  const visibleProducts = useMemo(() => filterAndSortProducts(products, {
    search: searchQuery,
    category: selectedCategory,
    sort: sortType
  }), [products, searchQuery, selectedCategory, sortType]);

  return (
    <Container maxWidth="lg" className="page-container">
      <Box className="page-heading">
        <Typography className="eyebrow">CATALOG / 01</Typography>
        <Typography variant="h1" component="h1">Каталог товаров</Typography>
        <Typography color="text.secondary">Найди нужный товар по названию, категории или цене.</Typography>
      </Box>

      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortType}
      />

      {isLoading ? <LoadingState label="Загружаем каталог..." /> : error ? <ErrorState message={error} onRetry={retry} /> : (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }} aria-live="polite">
            Найдено товаров: {visibleProducts.length}
          </Typography>
          <ProductList products={visibleProducts} onAddToCart={addToCart} />
        </>
      )}
    </Container>
  );
}
