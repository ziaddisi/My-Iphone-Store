export function normalizeReview(review, index = 0) {
  return {
    id: review?.id ?? review?.reviewId ?? `review-${index}`,
    userName:
      review?.userName ??
      review?.user?.name ??
      review?.createdBy ??
      review?.email ??
      "Customer",
    rating: Number(review?.rating ?? review?.rate ?? review?.stars ?? 0),
    comment: review?.comment ?? review?.content ?? review?.reviewText ?? "",
    createdAt: review?.createdAt ?? review?.date ?? review?.creationDate ?? null,
  };
}
