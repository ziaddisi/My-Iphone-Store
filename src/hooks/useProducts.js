import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productsApi";
import iphoneProducts from "../data/iphoneProducts";
import { normalizeProduct, unwrapCollection } from "../utils/productMappers";

export default function useProducts(filters = {}) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: async () => {
      try {
        const payload = await getProducts(filters);
        const products = unwrapCollection(payload).map(normalizeProduct);
        if (products.length) return { products, source: "api" };
      } catch (error) {
        console.warn("Products API unavailable; using local demo products.", error);
      }
      return { products: iphoneProducts.map(normalizeProduct), source: "local" };
    },
    staleTime: 5 * 60 * 1000,
  });
}
