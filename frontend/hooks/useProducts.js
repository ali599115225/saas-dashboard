import { useEffect, useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useProducts() {
  const { can } = useRBAC();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!can(PERMISSIONS.products.view)) {
      setProducts([]);
      setIsLoading(false);
      return;
    }

    async function fetchProducts() {
      try {
        const res = await fetch("http://127.0.0.1:5500/api/products", {
          credentials: "include",
        });
        const data = await res.json();
        setProducts(data);
      } catch {
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProducts();
  }, [can]);

  return { products, isLoading };
}
