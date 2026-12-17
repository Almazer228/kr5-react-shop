import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { filterAndSortProducts, formatPrice } from '../src/utils/productUtils.js';
import { validateOrderForm } from '../src/utils/formValidation.js';

const products = JSON.parse(readFileSync(new URL('../public/products.json', import.meta.url), 'utf8'));
assert.equal(products.length, 3, 'В каталоге должны быть ровно три исходных товара KR4.');
assert.deepEqual(products.map((product) => product.id), ['airpods', 'macbook', 'gpu']);
assert.deepEqual(products.map((product) => product.price), [1000, 1500, 2000]);

for (const product of products) {
  assert.ok(product.title && product.category && product.description);
  assert.ok(product.image.startsWith('https://raw.githubusercontent.com/'));
  assert.ok(product.fallbackImage.startsWith('/images/'));
  assert.ok(Array.isArray(product.specs) && product.specs.length > 0);
  assert.ok(existsSync(new URL(`../public${product.fallbackImage}`, import.meta.url)));
}

const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
for (const route of ['/', '/catalog', '/catalog/:productId', '/order', '/cart']) {
  assert.ok(app.includes(`path="${route}"`), `Не найден маршрут ${route}`);
}
assert.ok(app.includes('path="*"'), 'Не найден маршрут 404.');

const searchResult = filterAndSortProducts(products, {
  search: 'airpods', category: 'all', sort: 'default'
});
assert.deepEqual(searchResult.map((product) => product.id), ['airpods']);
assert.deepEqual(filterAndSortProducts(products, {
  search: '', category: 'laptop', sort: 'default'
}).map((product) => product.id), ['macbook']);
assert.deepEqual(filterAndSortProducts(products, {
  search: '', category: 'all', sort: 'price-desc'
}).map((product) => product.id), ['gpu', 'macbook', 'airpods']);
assert.equal(formatPrice(1500), '1 500 руб.');

assert.ok(Object.keys(validateOrderForm({
  name: '', email: '', phone: '', productId: '', agreement: false
})).length === 5, 'Пустая форма должна содержать ошибки валидации.');
assert.deepEqual(validateOrderForm({
  name: 'Alex', email: 'alex@example.com', phone: '+49 151 12345678',
  productId: 'macbook', agreement: true
}), {}, 'Корректно заполненная форма не должна содержать ошибок.');

const { getProducts, getProductById } = await import('../src/api/productsApi.js');
globalThis.fetch = async () => ({
  ok: true,
  status: 200,
  json: async () => products
});
assert.equal((await getProducts()).length, 3);
assert.equal((await getProductById('1')).id, 'airpods');
assert.equal((await getProductById('2')).id, 'macbook');
assert.equal((await getProductById('gpu')).id, 'gpu');
assert.equal(await getProductById('999'), null);

globalThis.fetch = async () => ({ ok: false, status: 503, json: async () => [] });
await assert.rejects(() => getProducts(), /HTTP 503/);

console.log('Проверки КР5 пройдены: товары, цены, изображения-резервы, маршруты, поиск, фильтр, сортировка, формат цены, валидация и API.');
