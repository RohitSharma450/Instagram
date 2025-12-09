import React from "react";
import { useSelector } from "react-redux";

const ExplorePage = () => {
  const { posts } = useSelector((store) => store.post);

  if (posts.length === 0) {
    return <p>No posts to show.</p>;
  }

  return (
    <div className="flex justify-center pt-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 ">
        {posts.map((post) => (
          <div
            key={post._id}
            className="flex flex-col items-center border border-gray-400 relative"
          >
            <img
              src={post.image}
              alt={`Image by ${post.username}`}
              className="w-full h-84 object-cover"
            />
            <div className="absolute top-0 bottom-0 left-0 right-0 flex justify-center items-center backdrop-blur-xs opacity-0 hover:opacity-100 text-black ">
              {post.likes.length}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExplorePage;
