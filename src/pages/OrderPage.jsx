import { useEffect, useMemo, useState } from 'react';
import {
  Alert, Box, Button, Checkbox, CircularProgress, Container, FormControl, FormControlLabel,
  InputLabel, MenuItem, Paper, Select, Snackbar, Stack, Typography
} from '@mui/material';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import { useSearchParams } from 'react-router-dom';
import FormField from '../components/FormField';
import { useProducts } from '../hooks/useProducts';
import { validateOrderForm } from '../utils/formValidation';

const DRAFT_KEY = 'kr5-order-draft';
const emptyForm = {
  name: '', email: '', phone: '', productId: '', comment: '', agreement: false
};

function readDraft(productFromUrl) {
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    return saved && typeof saved === 'object'
      ? { ...emptyForm, ...saved, productId: saved.productId || productFromUrl || '' }
      : { ...emptyForm, productId: productFromUrl || '' };
  } catch {
    return { ...emptyForm, productId: productFromUrl || '' };
  }
}

export default function OrderPage() {
  const [searchParams] = useSearchParams();
  const productFromUrl = searchParams.get('product') || '';
  const { products, isLoading, error: productsError, retry } = useProducts();
  const [formData, setFormData] = useState(() => readDraft(productFromUrl));
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    try {
      const hasData = Object.entries(formData).some(([key, value]) => key === 'agreement' ? value : String(value).trim() !== '');
      if (hasData) localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
      else localStorage.removeItem(DRAFT_KEY);
    } catch (storageError) {
      console.warn('Не удалось сохранить черновик формы:', storageError);
    }
  }, [formData]);

  useEffect(() => {
    if (productFromUrl && products.some((product) => product.id === productFromUrl)) {
      setFormData((current) => ({ ...current, productId: current.productId || productFromUrl }));
    }
  }, [productFromUrl, products]);

  const productOptions = useMemo(() => products.map((product) => ({
    id: product.id,
    title: product.title
  })), [products]);

  function handleFieldChange(event) {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setFormData((current) => ({ ...current, [name]: nextValue }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setHasSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateOrderForm(formData);
    setErrors(validationErrors);
    setHasSubmitted(true);

    if (Object.keys(validationErrors).length > 0) return;

    const selectedProduct = products.find((product) => product.id === formData.productId);
    setSuccessMessage(`Заявка на «${selectedProduct?.title || 'товар'}» успешно подготовлена. Данные не отправляются на сервер — это демонстрационный режим.`);
    setSuccessOpen(true);
    setFormData(emptyForm);
    setErrors({});
    setHasSubmitted(false);
    localStorage.removeItem(DRAFT_KEY);
  }

  function clearDraft() {
    setFormData(emptyForm);
    setErrors({});
    setHasSubmitted(false);
    setSuccessMessage('');
    localStorage.removeItem(DRAFT_KEY);
  }

  return (
    <Container maxWidth="md" className="page-container">
      <Box className="page-heading">
        <Typography className="eyebrow">ORDER / 03</Typography>
        <Typography variant="h1" component="h1">Оформление заявки</Typography>
        <Typography color="text.secondary">Заполни форму, и мы подготовим демонстрационную заявку.</Typography>
      </Box>

      <Paper component="section" elevation={0} className="form-paper">
        <Stack spacing={1} sx={{ mb: 3 }}>
          <Typography variant="h5" component="h2">Контактные данные</Typography>
          <Typography variant="body2" color="text.secondary">Поля со звёздочкой обязательны. Черновик автоматически сохраняется в этом браузере.</Typography>
        </Stack>

        {productsError && <Alert severity="warning" action={<Button color="inherit" size="small" onClick={retry}>Повторить</Button>} sx={{ mb: 2 }}>{productsError}</Alert>}

        <Box component="form" onSubmit={handleSubmit} noValidate className="order-form">
          <FormField label="Имя *" name="name" value={formData.name} error={errors.name} onChange={handleFieldChange} placeholder="Введите имя" required />
          <FormField label="E-mail *" name="email" type="email" value={formData.email} error={errors.email} onChange={handleFieldChange} placeholder="example@mail.ru" required />
          <FormField label="Телефон *" name="phone" type="tel" value={formData.phone} error={errors.phone} onChange={handleFieldChange} placeholder="+7 (900) 000-00-00" required />

          <FormControl fullWidth error={Boolean(errors.productId)}>
            <InputLabel id="order-product-label">Выбранный товар *</InputLabel>
            <Select
              labelId="order-product-label"
              id="order-product"
              name="productId"
              value={formData.productId}
              label="Выбранный товар *"
              onChange={handleFieldChange}
              disabled={isLoading || productOptions.length === 0}
            >
              {productOptions.map((product) => <MenuItem key={product.id} value={product.id}>{product.title}</MenuItem>)}
            </Select>
            {errors.productId && <Typography variant="caption" color="error" sx={{ mt: 0.75, ml: 1.75 }}>{errors.productId}</Typography>}
          </FormControl>

          <Box className="form-wide-field">
            <FormField label="Комментарий" name="comment" value={formData.comment} error={errors.comment} onChange={handleFieldChange} placeholder="Дополнительная информация" multiline rows={4} />
          </Box>

          <Box className="form-wide-field">
            <FormControl error={Boolean(errors.agreement)}>
              <FormControlLabel
                control={<Checkbox name="agreement" checked={formData.agreement} onChange={handleFieldChange} color="primary" />}
                label="Я согласен на обработку данных *"
              />
              {errors.agreement && <Typography variant="caption" color="error">{errors.agreement}</Typography>}
            </FormControl>
          </Box>

          {hasSubmitted && Object.keys(errors).length > 0 && (
            <Alert severity="warning" className="form-wide-field">Проверь поля формы: есть ошибки, которые нужно исправить.</Alert>
          )}

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} className="form-wide-field">
            <Button type="submit" variant="contained" size="large" startIcon={<SendOutlinedIcon />} disabled={isLoading || Boolean(productsError)}>
              Подготовить заявку
            </Button>
            <Button type="button" variant="outlined" color="inherit" size="large" onClick={clearDraft}>
              Очистить форму
            </Button>
          </Stack>
        </Box>
      </Paper>

      <Snackbar open={successOpen} autoHideDuration={6500} onClose={() => setSuccessOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" onClose={() => setSuccessOpen(false)} sx={{ width: '100%' }}>
          {successMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
}
