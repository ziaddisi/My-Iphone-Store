import axiosClient from "./axiosClient";

export const getProducts = async ({
  page = 1,
  limit = 100,
  search = "",
  category = "",
  sortBy = "name",
  ascending = true,
} = {}) => {
  const response = await axiosClient.get("/Products", {
    params: {
      page,
      limit,
      search: search || undefined,
      category: category || undefined,
      sortBy,
      ascending,
    },
  });
  return response.data;
};

export const getProductDetails = async (id) => {
  const response = await axiosClient.get(`/Products/${id}`);
  return response.data;
};
