import axios from "axios";
import { API_CONFIG } from "../config/Constants";

export const userSignup = async (formData) => {
  try {
    let res = await axios.post(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SIGN_UP}`,
      formData,
      {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );

    return {
      success: res.data.success,
      data: res.data.message,
      user: res.data.user,
    };
  } catch (error) {
    console.error("Signup error:", error);
    return {
      success: false,
      data:
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        "Something went wrong",
    };
  }
};

export const userLogin = async (formData) => {
  try {
    const res = await axios.post(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGIN}`,
      formData,
      {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );
    return {
      success: res.data.success,
      data: res.data.message,
      user: res.data.user,
    };
  } catch (error) {
    console.log("Login Error :", error);
    return {
      success: false,
      data: error.response.data.message || "Something went wrong",
    };
  }
};

export const logoutApi = async () => {
  try {
    const res = await axios.get(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGOUT}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );

    return {
      success: res.data.success,
      data: res.data.message,
    };
  } catch (error) {
    console.error("Logout Error:", error);
    return {
      success: false,
      data: error.response?.data?.message || "Something went wrong",
    };
  }
};
