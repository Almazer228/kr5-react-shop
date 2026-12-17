export function formatPrice(value) {
  return `${Number(value || 0).toLocaleString('ru-RU')} руб.`;
}

export function filterAndSortProducts(products, { search, category, sort }) {
  const normalizedSearch = search.trim().toLocaleLowerCase('ru');

  const filtered = products.filter((product) => {
    const matchesSearch = product.title.toLocaleLowerCase('ru').includes(normalizedSearch);
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const result = [...filtered];
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'title-asc') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return result;
}
