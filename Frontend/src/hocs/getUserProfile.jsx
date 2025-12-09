import React, { useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUserProfile } from "../redux/slice/userSlice";
// import { toast } from "react-toastify";

const getUserProfile = (userId) => {
  const dispatch = useDispatch();
  useEffect(() => {
    const getUserProfile = async () => {
      try {
        let res = await axios.get(
          `http://localhost:3000/api/user/user-profile/${userId}`,
          {
            withCredentials: true,
          }
        );

        if (res.data.success) {
          dispatch(setUserProfile(res.data?.user));
        }
      } catch (error) {
        console.log("User Post Error : ", error);
      }
    };
    getUserProfile();
  }, [userId]);
};

export default getUserProfile;
