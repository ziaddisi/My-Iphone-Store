import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  clearCart,
  getCartItems,
  removeCartItem,
  updateQuantity,
} from "../api/cartApi";
import { normalizeCart } from "../utils/cartMappers";

export const CART_QUERY_KEY = ["cart"];

export function useCartQuery(enabled = true) {
  return useQuery({
    queryKey: CART_QUERY_KEY,
    enabled,
    queryFn: async () => normalizeCart(await getCartItems()),
  });
}

function useCartMutation(mutationFn) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY }),
  });
}

export function useUpdateCartItem() {
  return useCartMutation(({ id, quantity }) => updateQuantity(id, quantity));
}

export function useRemoveCartItem() {
  return useCartMutation((id) => removeCartItem(id));
}

export function useClearCart() {
  return useCartMutation(() => clearCart());
}
