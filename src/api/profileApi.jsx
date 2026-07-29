import axiosClient from "./axiosClient";

export const changeEmail = async (
  newEmail
) => {
  const response =
    await axiosClient.patch(
      "/Profile/change-email",
      {
        NewEmail: newEmail,
      }
    );

  return response.data;
};

export const changePassword =
  async (
    currentPassword,
    newPassword,
    confirmPassword
  ) => {
    const response =
      await axiosClient.patch(
        "/Profile/change-password",
        {
          CurrentPassword:
            currentPassword,

          NewPassword:
            newPassword,

          ConfirmNewPassword:
            confirmPassword,
        }
      );

    return response.data;
  };