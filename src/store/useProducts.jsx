import { useEffect, useState } from "react";

const CACHE_KEY = "products_cache";

export default function useProducts() {
  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(CACHE_KEY)) ?? [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(products.length === 0);
  const [error, setError] = useState(null);

  useEffect(() => {
    // إن كانت النتيجة محفوظة فلا حاجة لطلب جديد
    if (sessionStorage.getItem(CACHE_KEY)) return;

    const controller = new AbortController();

    async function load() {
      try {
        const api = await fetch(
          "https://api.thecatapi.com/v1/breeds?limit=12",
          {
            signal: controller.signal,
            headers: { "x-api-key": import.meta.env.VITE_CAT_API_KEY },
          },
        );
        if (!api.ok) throw new Error(`Request failed: ${api.status}`);

        const data = await api.json();
        const list = data
          .filter((b) => b.image?.url)
          .map((b, i) => ({
            id: b.id,
            name: b.name,
            description: b.description,
            image: b.image.url,
            price: 100 + (i % 8) * 150,
          }));

        sessionStorage.setItem(CACHE_KEY, JSON.stringify(list));
        setProducts(list);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return { products, loading, error };
}
