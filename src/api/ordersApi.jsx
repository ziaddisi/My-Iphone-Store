import axiosClient from "./axiosClient";

export const getMyOrders = async () => {
  const response = await axiosClient.get("/Orders");
  return response.data;
};

export const getOrderById = async (orderId) => {
  const response = await axiosClient.get(`/Orders/${orderId}`);
  return response.data;
};
