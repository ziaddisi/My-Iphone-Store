export const unwrapCartItems = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.cartItems)) return payload.cartItems;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.result)) return payload.result;
  return [];
};

export const normalizeCartItem = (item = {}) => {
  const product = item.product ?? item.productDetails ?? {};
  const quantity = Number(item.count ?? item.quantity ?? item.qty ?? 1);
  const unitPrice = Number(
    item.price ?? item.unitPrice ?? product.price ?? product.finalPrice ?? 0
  );

  return {
    id: item.id ?? item.cartItemId ?? item._id ?? product.id ?? product.productId,
    productId: item.productId ?? product.id ?? product.productId,
    name:
      item.productName ??
      item.name ??
      product.name ??
      product.productName ??
      product.title ??
      "Product",
    image:
      item.imageUrl ??
      item.image ??
      product.mainImage ??
      product.imageUrl ??
      product.image ??
      product.images?.[0]?.url ??
      product.images?.[0] ??
      "https://placehold.co/240x240?text=Product",
    quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
    unitPrice: Number.isFinite(unitPrice) ? unitPrice : 0,
    stock: Number(item.stock ?? product.stock ?? product.quantity ?? 0),
    raw: item,
  };
};

export const normalizeCart = (payload) => {
  const items = unwrapCartItems(payload).map(normalizeCartItem);
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return {
    items,
    subtotal,
    totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0),
  };
};
