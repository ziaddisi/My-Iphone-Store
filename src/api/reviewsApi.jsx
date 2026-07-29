import axiosClient from "./axiosClient";

const unwrap = (payload) => payload?.data ?? payload?.result ?? payload;

export async function getProductReviews(productId) {
  const response = await axiosClient.get(`/Reviews/product/${productId}`);
  const payload = unwrap(response.data);
  return Array.isArray(payload) ? payload : payload?.items ?? payload?.reviews ?? [];
}

export async function addProductReview({ productId, rating, comment }) {
  const response = await axiosClient.post("/Reviews", {
    productId: Number(productId),
    rating: Number(rating),
    comment: comment.trim(),
  });
  return unwrap(response.data);
}
