import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addProductReview, getProductReviews } from "../api/reviewsApi";
import { normalizeReview } from "../utils/reviewMappers";

export function useProductReviews(productId) {
  return useQuery({
    queryKey: ["reviews", String(productId)],
    queryFn: async () => {
      const reviews = await getProductReviews(productId);
      return reviews.map(normalizeReview);
    },
    enabled: Boolean(productId),
    staleTime: 60_000,
    retry: 1,
  });
}

export function useAddReview(productId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ rating, comment }) =>
      addProductReview({ productId, rating, comment }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews", String(productId)] });
      queryClient.invalidateQueries({ queryKey: ["product", String(productId)] });
    },
  });
}
