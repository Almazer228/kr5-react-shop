export function validateOrderForm(formData) {
  const errors = {};
  const name = formData.name.trim();
  const email = formData.email.trim();
  const phoneDigits = formData.phone.replace(/\D/g, '');

  if (name.length < 2) errors.name = 'Введите имя (не менее 2 символов).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Введите корректный e-mail, например name@example.com.';
  }
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Телефон должен содержать от 10 до 15 цифр.';
  }
  if (!['airpods', 'macbook', 'gpu'].includes(formData.productId)) errors.productId = 'Выберите товар из списка.';
  if (!formData.agreement) errors.agreement = 'Необходимо согласиться на обработку данных.';

  return errors;
}
