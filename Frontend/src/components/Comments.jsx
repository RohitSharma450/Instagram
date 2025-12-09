import React, { useState } from "react";
import { FiMoreHorizontal } from "react-icons/fi";
import Modal from "./ui/Modal";
import DeatailModel from "./Options";
import { useSelector } from "react-redux";

const Comments = ({ post }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedPost = useSelector((state) => state.post.selectPost);

  console.log(selectedPost);

  return (
    <div className="w-[90vw] md:w-[60vw] h-[60vh] md:h-[80vh] bg-white rounded-lg ">
      <div className="flex h-full">
        <div className="w-1/2 h-full border-r">
          <img
            src={post?.image}
            alt="user-post"
            className="object-cover w-full h-full rounded-l-lg"
          />
        </div>
        <div className="w-1/2 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-gray-400 p-5">
            <div className="flex items-center text-sm gap-4">
              <img
                src={post?.author?.profilePicture}
                alt="profle-img"
                className="h-5 w-5 rounded-full"
              />
              <h3>{post?.author?.username}</h3>
              <li className="text-gray-400">2d</li>
            </div>
            <div className="cursor-pointer">
              <FiMoreHorizontal size={20} onClick={() => setIsOpen(true)} />
            </div>
          </div>
          <div className="flex-1 p-5">
            {selectedPost &&
              selectedPost._id === post._id &&
              selectedPost.comments.map((c) => (
                <div
                  key={c._id}
                  className="flex items-center mb-5 text-sm gap-4"
                >
                  <img
                    src={c.author?.profilePicture}
                    alt="profile-img"
                    className="h-5 w-5 rounded-full"
                  />
                  <h3 className="font-bold">{c.author?.username}</h3>
                  <p>{c.text}</p>
                </div>
              ))}
          </div>
          <div className="flex gap-1 border-t p-2">
            <input
              type="text"
              placeholder="Add a comment..."
              className="px-4 py-2 w-full outline-none"
            />
            <button className="px-4 py-2 outline-none">Post</button>
          </div>
          <Modal
            children={<DeatailModel />}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
          />
        </div>
      </div>
    </div>
  );
};

export default Comments;
