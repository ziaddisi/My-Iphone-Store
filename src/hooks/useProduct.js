import { useQuery } from "@tanstack/react-query";
import { getProductDetails } from "../api/productsApi";
import iphoneProducts from "../data/iphoneProducts";
import { normalizeProduct } from "../utils/productMappers";

export default function useProduct(id) {
  return useQuery({
    queryKey: ["product", id],
    enabled: Boolean(id),
    queryFn: async () => {
      try {
        const payload = await getProductDetails(id);
        const product = normalizeProduct(payload?.data ?? payload?.product ?? payload);
        if (product.id) return product;
      } catch (error) {
        console.warn("Product details API unavailable; using local product.", error);
      }
      const localProduct = iphoneProducts.find((item) => String(item.id) === String(id));
      if (!localProduct) throw new Error("Product not found");
      return normalizeProduct(localProduct);
    },
  });
}
