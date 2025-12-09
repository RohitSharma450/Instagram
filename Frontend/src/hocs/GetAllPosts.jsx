import React, { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setPosts } from "../redux/slice/postSlice";

const GetAllPosts = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    let getAllPost = async () => {
      let res = await axios.get("http://localhost:3000/api/post/all-post", {
        headers: {
          "Content-type": "application/json",
        },
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setPosts(res.data?.allPosts));
      }
    };
    getAllPost();
  }, []);
};

export default GetAllPosts;
