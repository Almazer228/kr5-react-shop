import { useCallback, useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError('');

    getProducts({ signal: controller.signal })
      .then((data) => setProducts(data))
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError.message || 'Неизвестная ошибка.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [retryKey]);

  const retry = useCallback(() => setRetryKey((key) => key + 1), []);
  return { products, isLoading, error, retry };
}
