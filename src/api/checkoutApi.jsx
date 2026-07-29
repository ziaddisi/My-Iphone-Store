import axiosClient from "./axiosClient";

export const checkout = async (paymentMethod) => {
  const response = await axiosClient.post(
    "/Checkouts",
    {
      PaymentMethod: paymentMethod,
    }
  );

  return response.data;
};