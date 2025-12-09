export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
  ENDPOINTS: {
    // USER APIs
    SIGN_UP: "/api/user/register",
    LOGIN: "/api/user/login",
    LOGOUT: "/api/user/logout",

    // POST APIs
    Add_POST: "/api/post/add",
  },
};
