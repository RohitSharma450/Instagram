import React from "react";
import Post from "../components/Post";
import { useSelector } from "react-redux";
import withAuth from "../hocs/withAuth";

const FeedPage = () => {
  const { posts } = useSelector((state) => state.post);

  return (
    <div className="flex flex-col items-center pl-20 pr-40">
      {Array.isArray(posts) && posts.length > 0 ? (
        posts.map((post) => <Post key={post._id} post={post} />)
      ) : (
        <p className="text-gray-500 mt-10">No posts available</p>
      )}
    </div>
  );
};

export default withAuth(FeedPage);
