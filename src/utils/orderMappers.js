const toNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

const firstDefined = (...values) => values.find((value) => value !== undefined && value !== null);

export function normalizeOrderItem(raw = {}) {
  const product = raw.product ?? raw.Product ?? raw.productDetails ?? {};
  const quantity = toNumber(firstDefined(raw.quantity, raw.count, raw.qty, raw.Quantity, raw.Count), 1);
  const unitPrice = toNumber(
    firstDefined(raw.unitPrice, raw.price, raw.Price, product.price, product.Price),
    0
  );

  return {
    id: firstDefined(raw.id, raw.orderItemId, raw.productId, product.id, crypto.randomUUID()),
    productId: firstDefined(raw.productId, raw.ProductId, product.id, product.productId),
    name: firstDefined(raw.productName, raw.name, product.name, product.productName, "Product"),
    image: firstDefined(raw.image, raw.imageUrl, product.image, product.imageUrl, "/vite.svg"),
    quantity,
    unitPrice,
    total: toNumber(firstDefined(raw.total, raw.totalPrice, raw.subTotal), unitPrice * quantity),
  };
}

export function normalizeOrder(raw = {}) {
  const itemsSource = firstDefined(
    raw.items,
    raw.orderItems,
    raw.products,
    raw.details,
    raw.orderDetails,
    []
  );
  const items = Array.isArray(itemsSource) ? itemsSource.map(normalizeOrderItem) : [];
  const calculatedTotal = items.reduce((sum, item) => sum + item.total, 0);

  return {
    id: firstDefined(raw.id, raw.orderId, raw.number, raw.orderNumber, "—"),
    status: firstDefined(raw.status, raw.orderStatus, raw.paymentStatus, "Pending"),
    paymentMethod: firstDefined(raw.paymentMethod, raw.method, raw.paymentType, "Unknown"),
    createdAt: firstDefined(raw.createdAt, raw.orderDate, raw.date, raw.createdOn, null),
    total: toNumber(firstDefined(raw.total, raw.totalPrice, raw.amount, raw.grandTotal), calculatedTotal),
    items,
  };
}

export function normalizeOrders(payload) {
  const data = payload?.response ?? payload?.data ?? payload?.items ?? payload;
  if (Array.isArray(data)) return data.map(normalizeOrder);
  if (Array.isArray(data?.items)) return data.items.map(normalizeOrder);
  return [];
}
