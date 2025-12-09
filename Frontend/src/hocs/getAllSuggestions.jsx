import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setSuggestedUser } from "../redux/slice/userSlice";
import axios from "axios";
import { toast } from "react-toastify";

const getAllSuggestions = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const allSuggestions = async () => {
      try {
        let res = await axios.get(
          "http://localhost:3000/api/user/suggested-users",
          {
            withCredentials: true,
          }
        );

        if (res.data.success) {
          dispatch(setSuggestedUser(res.data?.user));
        }
      } catch (error) {
        console.log("Suggestion Error :", error);
        toast.error(error.response.data?.message);
      }
    };
    allSuggestions();
  }, []);
};

export default getAllSuggestions;
