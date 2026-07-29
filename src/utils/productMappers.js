export const unwrapCollection = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.products)) return payload.products;
  if (Array.isArray(payload?.result)) return payload.result;
  return [];
};

export const normalizeProduct = (product = {}) => ({
  id: product.id ?? product.productId ?? product._id,
  name: product.name ?? product.productName ?? product.title ?? "Untitled product",
  category:
    product.category?.name ??
    product.categoryName ??
    product.category ??
    "Other",
  categoryId: product.category?.id ?? product.categoryId,
  price: Number(product.price ?? product.finalPrice ?? product.unitPrice ?? 0),
  rate: Number(product.rate ?? product.rating ?? product.averageRating ?? 0),
  image:
    product.mainImage ??
    product.imageUrl ??
    product.image ??
    product.images?.[0]?.url ??
    product.images?.[0] ??
    "https://placehold.co/600x600?text=Apple+Product",
  description: product.description ?? product.details ?? "",
  storage: product.storage ?? product.capacity ?? "—",
  color: product.color ?? "—",
  stock: product.stock ?? product.quantity ?? product.availableQuantity,
  raw: product,
});

export const normalizeCategory = (category = {}) => ({
  id: category.id ?? category.categoryId ?? category._id ?? category.name,
  name: category.name ?? category.categoryName ?? category.title ?? "Other",
  image:
    category.imageUrl ??
    category.image ??
    category.icon ??
    "https://placehold.co/600x400?text=Category",
});
