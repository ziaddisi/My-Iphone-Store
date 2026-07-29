import axiosClient from "./axiosClient";

export const loginUser = async ({ email, password }) => {
  const response = await axiosClient.post("/auth/Account/Login", { email, password });
  return response.data;
};

export const registerUser = async (payload) => {
  const response = await axiosClient.post("/auth/Account/Register", payload);
  return response.data;
};

export const sendResetCode = async (email) => {
  const response = await axiosClient.post("/auth/Account/SendCode", { email });
  return response.data;
};

export const resetPassword = async ({ email, code, password, confirmPassword }) => {
  const response = await axiosClient.post("/auth/Account/ResetPassword", {
    email,
    code,
    password,
    confirmPassword,
  });
  return response.data;
};

export const refreshAccessToken = async (refreshToken) => {
  const response = await axiosClient.post(
    "/auth/Account/RefreshToken",
    { refreshToken },
    { skipAuthRefresh: true }
  );
  return response.data;
};
