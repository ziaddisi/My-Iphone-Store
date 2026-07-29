import axiosClient from "./axiosClient";

export const getCategories = async () => {
  const response = await axiosClient.get("/Categories");
  return response.data;
};

export const getProductsByCategory = async (categoryIdOrName) => {
  try {
    const response = await axiosClient.get(`/Categories/${encodeURIComponent(categoryIdOrName)}/Products`);
    return response.data;
  } catch (error) {
    if (error.response?.status !== 404) throw error;
    const response = await axiosClient.get("/Products", {
      params: { categoryId: categoryIdOrName, category: categoryIdOrName },
    });
    return response.data;
  }
};
