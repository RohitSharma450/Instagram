import axios from "axios";
import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import { addPost } from "../api/postApi";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "../redux/slice/postSlice";

const CreatePost = () => {
  const imageRef = useRef();
  const dispatch = useDispatch();
  const { posts } = useSelector((state) => state.post);
  const [preview, setPreview] = useState(null);
  const [loading, setloading] = useState(false);
  const [formData, setFormData] = useState({
    image: "",
    content: "",
  });

  const inputHandler = (e) => {
    const { name, value, files } = e.target;
    if (name === "content") {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    } else if (files && files[0]) {
      const file = files[0];
      setFormData((prevData) => ({
        ...prevData,
        [name]: file,
      }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setloading(true);

    const data = new FormData();
    data.append("image", formData.image);
    if (preview) data.append("content", formData.content);
    console.log(data);

    const res = await addPost(data);
    if (res.success) {
      toast.success(res.message);
      dispatch(setPosts([res.data, ...posts]));
      setFormData({ image: "", content: "" });
      setPreview(null);
    } else {
      toast.error(res.message);
    }
    setloading(false);
  };

  return (
    <div className="w-[40vw] max-w-lg mx-auto rounded-2xl bg-white shadow-lg">
      <div className="text-center m-2">
        <h2 className="font-bold text-xl">Create New Post</h2>
      </div>
      <hr className="border-gray-300 mb-4" />
      <div className="flex justify-center flex-col items-center">
        <form
          onSubmit={handleSubmit}
          className="w-full space-y-4 p-4"
          encType="multipart/form-data"
        >
          <div className="flex flex-col text-center">
            <label htmlFor="content" className="text-sm text-gray-700 mb-5">
              Write your content here...
            </label>
            <textarea
              rows={preview ? "3" : "10"}
              id="content"
              name="content"
              value={formData.content}
              onChange={inputHandler}
              placeholder="Add your content here..."
              className="w-full border border-gray-300 rounded-lg p-3 text-sm outline-none "
            />
          </div>

          <div className="w-full flex justify-center p-5">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="max-h-48 object-contain rounded-lg border border-gray-300"
              />
            ) : (
              "Drag your images here..."
            )}
          </div>
          <input
            ref={imageRef}
            type="file"
            name="image"
            className="hidden"
            onChange={inputHandler}
            accept="image/*"
          />

          <div className="w-full flex justify-center p-4">
            {preview ? (
              <button
                type="submit"
                className="bg-black w-full text-white rounded-lg px-4 py-2 mt-4 hover:bg-gray-800 transition-colors"
              >
                {loading ? (
                  <span className="border-2 border-gray-400 border-t-transparent rounded-full h-6 w-6 animate-spin inline-block"></span>
                ) : (
                  "Post"
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => imageRef.current.click()}
                className="bg-black w-full text-white rounded-lg px-4 py-2 mt-4 hover:bg-gray-800 transition-colors"
              >
                Select from computer
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
