import React, { useState } from "react";
import {
  FiMoreHorizontal,
  FiHeart,
  FiMessageCircle,
  FiShare2,
  FiBookmark,
} from "react-icons/fi";
import Modal from "../components/ui/Modal";
import DeatailModel from "./Options";
import Comments from "./Comments";
import axios from "axios";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { setPosts, setSelectedPost } from "../redux/slice/postSlice";

const Post = ({ post }) => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [Comment, setIsComment] = useState(false);
  const [text, setText] = useState("");
  const [postComment, setPostComment] = useState(post.comments.length);
  const [postLike, setPostLike] = useState(post.likes.length);
  const { posts } = useSelector((store) => store.post);
  const user = useSelector((store) => store.user.value);
  const [liked, setLiked] = useState(post.likes.includes(user._id) || false);

  console.log(posts);

  const inputHandler = (e) => {
    setText(e.target.value);
  };

  const likeAndDislike = async () => {
    try {
      let res = await axios.get(
        `http://localhost:3000/api/post/like/${post._id}`,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        setLiked(!liked);
        const updateLike = liked ? postLike - 1 : postLike + 1;
        setPostLike(updateLike);
        const updatedLikePost = posts.map((p) =>
          p._id === post._id
            ? {
                ...post,
                likes: liked
                  ? p.likes.filter((id) => id !== user._id)
                  : [...p.likes, user._id],
              }
            : p
        );
        dispatch(setPosts(updatedLikePost));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log("Like and Dislike Error :", error);
      toast.error(error.response?.data?.message);
    }
  };

  const addComments = async () => {
    try {
      let res = await axios.post(
        `http://localhost:3000/api/post/comment/${post._id}`,
        { text },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        const updatedCommentData = [res.data.comment, ...post.comments];
        setPostComment(updatedCommentData.length);
        const updatedComment = posts.map((p) =>
          p._id === post._id ? { ...p, comments: updatedCommentData } : p
        );
        dispatch(setPosts(updatedComment));
        toast.success(res.data.message);
        setText("");
      }
    } catch (error) {
      console.log("Comments Error :", error);
      toast.error(error.response?.data?.message || "Failed to add comment");
    }
  };

  return (
    <div className="w-1/3 mt-10 mb-10">
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center text-sm gap-4">
          <img
            src={post.author?.profilePicture}
            alt="profle-img"
            className="h-7 w-7 rounded-full"
          />
          <h3>
            <Link to={`profile/${post.author._id}`}>
              {post.author?.username}
            </Link>
          </h3>
          {/* <p className="text-gray-400">2d</p> */}
        </div>
        <div className="cursor-pointer">
          <FiMoreHorizontal size={20} onClick={() => setIsOpen(true)} />
        </div>
      </div>
      <div className="flex items-center justify-center border border-gray-400 rounded-sm">
        <img
          src={post?.image}
          alt="user-post"
          className="w-full h-full rounded-sm"
        />
      </div>
      <div className="pt-3">
        <div className="flex justify-between items-center text-3xl">
          <div className="flex gap-6 items-center cursor-pointer mb-3">
            <FiHeart
              onClick={likeAndDislike}
              className={
                liked ? "text-red-500 fill-red-500" : "hover:text-gray-500"
              }
            />
            <FiMessageCircle
              className="hover:text-blue-500"
              onClick={() => {
                setIsComment(true);
                dispatch(setSelectedPost(post));
              }}
            />
            <FiShare2 className="hover:text-green-500" />
          </div>
          <div className="mb-3 cursor-pointer">
            <FiBookmark />
          </div>
        </div>
        <div className="text-sm">
          <h3 className="font-bold">{post.likes.length} likes</h3>
          <div>
            <p className="mt-2">
              <span className="font-bold mr-2">{post.author?.username}</span>
              {post?.content}
            </p>
            <p
              className="text-gray-400 mt-2 cursor-pointer"
              onClick={() => {
                setIsComment(true);
                dispatch(setSelectedPost(post));
              }}
            >
              View all {postComment} comments
            </p>
          </div>
        </div>
        <div className="mt-2 flex justify-between items-center">
          <input
            type="text"
            value={text}
            onChange={inputHandler}
            placeholder="Add a comment..."
            className="text-sm outline-none w-full py-2 "
          />
          {text.trim() && (
            <button className="text-blue-400" onClick={addComments}>
              Post
            </button>
          )}
        </div>
        <hr className="mt-2 text-gray-300" />
      </div>
      <Modal
        children={<DeatailModel post={post} />}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
      <Modal
        children={<Comments post={post} />}
        isOpen={Comment}
        onClose={() => {
          setIsComment(false);
        }}
      />
    </div>
  );
};

export default Post;
