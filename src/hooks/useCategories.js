import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../api/categoriesApi";
import { normalizeCategory, unwrapCollection } from "../utils/productMappers";

const localCategories = [
  { id: "iPhone", name: "iPhone", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab" },
  { id: "Apple Watch", name: "Apple Watch", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12" },
  { id: "AirPods", name: "AirPods", image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434" },
  { id: "Accessories", name: "Accessories", image: "https://images.unsplash.com/photo-1580910051074-3eb694886505" },
];

export default function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      try {
        const payload = await getCategories();
        const categories = unwrapCollection(payload).map(normalizeCategory);
        if (categories.length) return { categories, source: "api" };
      } catch (error) {
        console.warn("Categories API unavailable; using local categories.", error);
      }
      return { categories: localCategories, source: "local" };
    },
    staleTime: 10 * 60 * 1000,
  });
}
