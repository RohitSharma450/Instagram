import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "../components/ui/Button";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { setUser } from "../redux/slice/userSlice";

const EditPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const imageRef = useRef();
  const { userProfile } = useSelector((store) => store.user);
  const user = useSelector((store) => store.user.value);
  const [load, setLoad] = useState(false);

  const [formData, setFormData] = useState({
    profilePicture: null,
    bio: userProfile.bio || "",
    gender: "",
  });

  const inputHandler = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const onSubmit = async (e) => {
    try {
      e.preventDefault();
      setLoad(true);

      const data = new FormData();
      if (formData.profilePicture)
        data.append("profilePicture", formData.profilePicture);
      if (formData.bio) data.append("bio", formData.bio);
      if (formData.gender) data.append("gender", formData.gender);

      let res = await axios.put(
        "http://localhost:3000/api/user/edit-profile",
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message || "Profile updated!");
        const updatedUser = {
          ...user,
          ...res.data?.user,
        };
        dispatch(setUser(updatedUser));
        setFormData({
          profilePicture: null,
          bio: "",
          gender: "",
        });
        navigate(`/profile/${user._id}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      console.log("Edit Error : ", error);
    } finally {
      setLoad(false);
    }
  };

  return (
    <div className="flex justify-center h-screen pt-10">
      <div>
        <div>
          <h2 className="font-bold text-2xl">Edit profile</h2>
        </div>
        <form onSubmit={onSubmit}>
          {/* Profile Picture */}
          <div className="flex justify-between items-center mt-10 bg-[#dcdcdc] p-5 rounded-2xl">
            <div className="flex items-center gap-4 w-2xl">
              <img
                src={
                  formData.profilePicture
                    ? URL.createObjectURL(formData.profilePicture)
                    : userProfile?.profilePicture
                }
                alt="user-image"
                className="rounded-full h-16 w-16 object-cover"
              />
              <div>
                <h2>{userProfile?.username}</h2>
                <h2>
                  {userProfile?.bio || "I am a Full Stack Developer Soon."}
                </h2>
              </div>
            </div>
            <div>
              <input
                ref={imageRef}
                type="file"
                name="profilePicture"
                onChange={inputHandler}
                className="hidden"
              />
              <p
                className="px-8 py-2 bg-black cursor-pointer hover:bg-zinc-900 text-white rounded"
                onClick={() => imageRef.current.click()}
              >
                Change Photo
              </p>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-10">
            <h2 className="font-bold text-2xl">Bio</h2>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={inputHandler}
              placeholder="Bio"
              rows={4}
              className="w-full p-2 border rounded-2xl outline-none"
            ></textarea>
          </div>

          {/* Gender */}
          <div className="mt-10">
            <h2 className="font-bold text-2xl">Gender</h2>
            <select
              name="gender"
              value={formData.gender}
              onChange={inputHandler}
              className="w-1/2 border outline-none p-5 rounded-2xl"
            >
              <option value="">Select Gender</option>
              <option value="male">male</option>
              <option value="female">female</option>
            </select>
          </div>

          {/* Submit */}
          <div className="mt-10 flex gap-5 justify-end ">
            {" "}
            <Button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                navigate(-1);
              }}
              className="ml-5 px-8 py-2 cursor-pointer bg-gray-400 hover:bg-gray-300 rounded text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className={`px-8 py-2 cursor-pointer bg-black hover:bg-zinc-900 text-white rounded flex justify-center items-center gap-3`}
            >
              <span
                className={`${
                  load
                    ? "h-5 w-5 border-3 border-t-transparent rounded-full animate-spin"
                    : ""
                }`}
              ></span>{" "}
              Submit
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPage;
