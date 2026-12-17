import {
  Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Stack, Typography
} from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/productUtils';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <Card className="product-card" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        image={product.image}
        srcSet={product.srcSet}
        sizes={product.sizes}
        alt={product.alt || product.title}
        loading="lazy"
        decoding="async"
        onError={(event) => {
          if (!event.currentTarget.dataset.fallbackApplied && product.fallbackImage) {
            event.currentTarget.dataset.fallbackApplied = 'true';
            event.currentTarget.src = product.fallbackImage;
            event.currentTarget.removeAttribute('srcset');
          }
        }}
        className="product-card-media"
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Stack direction="row" spacing={1} alignItems="center" useFlexGap flexWrap="wrap">
          <Chip label={product.categoryLabel} size="small" variant="outlined" />
          <Chip
            label={product.isAvailable ? 'Доступен для заявки' : 'Временно недоступен'}
            color={product.isAvailable ? 'success' : 'default'}
            size="small"
          />
        </Stack>
        <Typography variant="h6" component="h2" className="product-card-title">
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
          {product.shortDescription}
        </Typography>
        <Typography variant="h5" component="p" className="product-price">
          {formatPrice(product.price)}
        </Typography>
      </CardContent>
      <CardActions className="product-card-actions">
        <Box className="product-actions-inner">
          <Button component={Link} to={`/catalog/${product.id}`} variant="outlined" color="inherit">
            Подробнее
          </Button>
          <Button
            variant="contained"
            onClick={() => onAddToCart(product)}
            disabled={!product.isAvailable}
            startIcon={<ShoppingCartOutlinedIcon />}
          >
            В корзину
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}
