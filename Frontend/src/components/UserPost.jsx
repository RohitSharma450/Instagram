import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import getUserProfile from "../hocs/getUserProfile";

const UserPost = () => {
  const param = useParams();
  let id = param.id;
  const [changeState, setChangeState] = useState("post");
  const { posts } = useSelector((store) => store.post);
  let filterUserPost = posts.filter((post) => post?.author?._id === id);
  let saved;
  let displayFilterPost = changeState === "post" ? filterUserPost : saved;
  getUserProfile(id);

  return (
    <div>
      <div className="flex justify-center gap-50 pt-10 pb-6">
        <p
          className={`cursor-pointer ${
            changeState === "post" ? "text-blue-500" : "text-gray-400"
          }`}
          onClick={() => setChangeState("post")}
        >
          Posts
        </p>
        <p
          className={`cursor-pointer ${
            changeState === "saved" ? "text-blue-500" : "text-gray-400"
          }`}
          onClick={() => setChangeState("saved")}
        >
          Saved
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {Array.isArray(displayFilterPost) &&
          displayFilterPost.map((post) => (
            <div key={post._id}>
              <img src={post.image} alt="" className="h-94 w-94 border" />
            </div>
          ))}
      </div>
    </div>
  );
};

export default UserPost;
