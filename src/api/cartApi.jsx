import axiosClient from "./axiosClient";


export const addToCart = async (
  productId,
  count
) => {
  const response = await axiosClient.post(
    "/Carts",
    {
      ProductId: productId,
      Count: count,
    }
  );

  return response.data;
};

export const getCartItems = async () => {
  const response =
    await axiosClient.get("/Carts");

  return response.data;
};

export const removeCartItem = async (
  id
) => {
  const response =
    await axiosClient.delete(
      `/Carts/${id}`
    );

  return response.data;
};

export const clearCart = async () => {
  const response =
    await axiosClient.delete(
      "/Carts/clear"
    );

  return response.data;
};

export const updateQuantity = async (
  id,
  count
) => {
  const response =
    await axiosClient.patch(
      `/Carts/${id}`,
      {
        count,
      }
    );

  return response.data;
};