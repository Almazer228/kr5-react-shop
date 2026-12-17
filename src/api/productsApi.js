const PRODUCTS_URL = '/products.json';

/** Загружает каталог из mock-файла. Позже URL можно заменить на backend endpoint. */
export async function getProducts({ signal } = {}) {
  const response = await fetch(PRODUCTS_URL, { signal });

  if (!response.ok) {
    throw new Error(`Не удалось загрузить каталог (HTTP ${response.status}).`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Файл товаров имеет неверный формат: ожидался массив.');
  }

  return data;
}

/** Возвращает один товар по ID или null, если такого товара нет. */
export async function getProductById(productId, { signal } = {}) {
  const products = await getProducts({ signal });

  // В KR4 использовались строковые ID airpods/macbook/gpu.
  // Числовые адреса сохранены как совместимый способ проверки из методички KR5.
  const legacyRouteIds = { '1': 'airpods', '2': 'macbook', '3': 'gpu' };
  const normalizedId = legacyRouteIds[String(productId)] || String(productId);

  return products.find((product) => String(product.id) === normalizedId) ?? null;
}
