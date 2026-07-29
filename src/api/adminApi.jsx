import axiosClient from "./axiosClient";

export const getUsers = async () => {
  const response = await axiosClient.get(
    "/admin/Manages/users"
  );

  return response.data;
};

export const getOrders = async () => {
  const response = await axiosClient.get(
    "/admin/orders?status=Approved"
  );

  return response.data;
};

export const getAdminCategories = async () => {
  const response = await axiosClient.get(
    "/admin/Categories"
  );

  return response.data;
};

export const getAdminProducts = async () => {
  const response = await axiosClient.get(
    "/admin/Products"
  );

  return response.data;
};