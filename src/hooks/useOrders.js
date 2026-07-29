import { useQuery } from "@tanstack/react-query";
import { getMyOrders } from "../api/ordersApi";
import { normalizeOrders } from "../utils/orderMappers";

export const ORDERS_QUERY_KEY = ["orders", "mine"];

export function useMyOrders() {
  return useQuery({
    queryKey: ORDERS_QUERY_KEY,
    queryFn: async () => normalizeOrders(await getMyOrders()),
  });
}
