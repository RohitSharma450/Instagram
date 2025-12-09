import React from "react";
import { setPosts } from "../redux/slice/postSlice";
import { toast } from "react-toastify";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";

const DeatailModel = ({ post }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.value);
  const { posts } = useSelector((state) => state.post);

  const deletePost = async () => {
    try {
      let res = await axios.delete(
        `http://localhost:3000/api/post/delete-post/${post._id}`,
        { withCredentials: true }
      );

      console.log("Delete Response:", res.data);

      if (res.data.success) {
        let updatedPosts = posts.filter((p) => p._id !== post._id);
        dispatch(setPosts(updatedPosts));
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message || "Delete failed");
      }
    } catch (error) {
      console.log("Delete Error:", error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      className="bg-white text-black rounded-2xl cursor-pointer text-center p-6 border border-white/20"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex flex-col">
        {user?._id === post?.author?._id && (
          <button
            onClick={deletePost}
            className="text-xl cursor-pointer font-semibold mb-4 border-b"
          >
            Delete
          </button>
        )}
        <button className="text-xl cursor-pointer font-semibold mb-4 border-b">
          Add to favorites
        </button>
        <button className="text-xl cursor-pointer font-semibold mb-4 border-b">
          About this account
        </button>
        <button className="text-xl cursor-pointer font-semibold ">
          Cancel
        </button>
      </div>
    </div>
  );
};

export default DeatailModel;
