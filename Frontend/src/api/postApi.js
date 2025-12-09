import axios from "axios";
import { API_CONFIG } from "../config/Constants";

export const addPost = async (data) => {
  try {
    let res = await axios.post(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.Add_POST}`,
      data,
      {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    return {
      success: res.data.success,
      message: res.data.message,
      data: res.data.post,
    };
  } catch (error) {
    console.log("Add Post Error :", error);
    return {
      success: false,
      message: error.response.data?.message || "Something went wrong",
    };
  }
};
