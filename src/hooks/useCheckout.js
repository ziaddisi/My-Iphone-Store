import { useMutation, useQueryClient } from "@tanstack/react-query";
import { checkout } from "../api/checkoutApi";
import { CART_QUERY_KEY } from "./useCart";
import { ORDERS_QUERY_KEY } from "./useOrders";

export function useCheckout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: checkout,
    onSuccess: async () => {
      queryClient.setQueryData(CART_QUERY_KEY, {
        items: [],
        subtotal: 0,
        totalQuantity: 0,
      });
      await queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
    },
  });
}
