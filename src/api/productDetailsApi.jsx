import axiosClient from "./axiosClient";
import { addToCart } from "../api/cartApi";

export const getProductDetails = async (id) => {
  const response = await axiosClient.get(
    `/Products/${id}`
  );
const handleAddToCart = async () => {
  try {
    await addToCart(product.id, 1);

    alert("Product Added To Cart");
  } catch (error) {
    console.log(error);

    alert("Failed To Add Product");
  }
};
  return response.data;
};