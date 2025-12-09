import React, { useState } from "react";
import Button from "../components/ui/Button";
import { toast } from "react-toastify";
import { userLogin, userSignup } from "../api/userApi";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/slice/userSlice";

const AuthPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [login, setLogin] = useState("login");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let res;
      if (login === "login") {
        res = await userLogin(formData);
      } else {
        res = await userSignup(formData);
      }

      if (res.success) {
        toast.success(res.data);
        dispatch(setUser(res.user));
        navigate("/");
        setFormData({ username: "", email: "", password: "" });
      } else {
        toast.error(res.data);
      }
    } catch (error) {
      console.log("Something wrong", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen p-5">
      <div className="w-1/1 md:w-2/4 xl:w-1/4 mx-auto mt-20 border p-5 md:p-10 rounded-lg shadow-lg">
        <h1 className="font-bold text-2xl text-center mb-5">
          Registration Page
        </h1>
        <p className="text-center mb-5">Register to see Photos and videos</p>
        <form onSubmit={handleSubmit}>
          {login === "signup" && (
            <div className="mb-4">
              <label htmlFor="username" className="font-bold">
                Username:
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="px-4 py-2 border outline-none rounded-md w-full"
              />
            </div>
          )}
          <div className="mb-4">
            <label htmlFor="email" className="font-bold">
              Email Id:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="px-4 py-2 border outline-none rounded-md w-full"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="font-bold">
              Password:
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="px-4 py-2 border outline-none rounded-md w-full"
            />
          </div>
          <div className="mb-5">
            {login === "signup" ? (
              <p>
                Create a new Account?{" "}
                <span
                  className="underline text-red-400 font-bold cursor-pointer"
                  onClick={() => setLogin("login")}
                >
                  Signup
                </span>{" "}
              </p>
            ) : (
              <p>
                Already have Account?{" "}
                <span
                  className="underline text-red-400 font-bold cursor-pointer"
                  onClick={() => setLogin("signup")}
                >
                  Login
                </span>{" "}
              </p>
            )}
          </div>
          <div className="flex justify-end">
            <Button
              className={`px-8 py-2 bg-black cursor-pointer hover:bg-zinc-900
                text-white rounded disabled:bg-zinc-700 disabled:cursor-not-allowed`}
              disabled={!formData.email || !formData.password}
            >
              {loading ? (
                <div className="flex items-center">
                  <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                </div>
              ) : (
                "Submit"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
