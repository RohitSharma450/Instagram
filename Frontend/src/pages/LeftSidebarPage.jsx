import React, { useState } from "react";
import {
  FiHome,
  FiSearch,
  FiCompass,
  FiTrendingUp,
  FiMessageCircle,
  FiPlusSquare,
  FiUser,
  FiLogOut,
} from "react-icons/fi";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { logoutApi } from "../api/userApi";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../redux/slice/userSlice";
import Modal from "../components/ui/Modal";
import CreatePost from "../components/CreatePost";

const SidebarPage = () => {
  const user = useSelector((store) => store.user.value);
  const { notification } = useSelector((state) => state.RealTimeNotification);
  console.log(notification);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const logout = async () => {
    const res = await logoutApi();

    if (res.success) {
      toast.success(res.data);
      dispatch(setUser(null));
      navigate("/register");
    } else {
      toast.error(res.data);
    }
  };

  const sidebarContent = [
    { icon: <FiHome />, text: "Home", onClick: () => navigate("/") },
    {
      icon: <FiSearch />,
      text: "Search",
      onClick: () => navigate("/search"),
    },
    {
      icon: <FiCompass />,
      text: "Explore",
      onClick: () => navigate("/explore"),
    },
    {
      icon: <FiTrendingUp />,
      text: "Trending",
      onClick: () => toast.info("Trending coming soon"),
    },
    {
      icon: <FiMessageCircle />,
      text: "Message",
      onClick: () => navigate("/messages"),
    },
    { icon: <FiPlusSquare />, text: "Create", onClick: () => setOpen(true) },
    {
      icon: (
        <img
          src={
            user?.profilePicture ||
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCbU49DD_iYcjSUEXG-Oy7POjJzaMn1GYEZg&s"
          }
          alt="profile"
          className="h-5 w-5 rounded-full object-cover"
        />
      ),
      text: "Profile",
      onClick: () => navigate(`/profile/${user._id}`),
    },
    { icon: <FiLogOut />, text: "Logout", onClick: logout },
  ];

  return (
    <div className="fixed top-0 left-0 border-r border-gray-400 h-screen p-5 w:1/5 xl:w-[16%]">
      <div className="flex flex-col">
        <h1 className="mb-5 text-2xl font-bold">
          <Link to={"/"}>Instagram</Link>
        </h1>
        {sidebarContent.map((item) => (
          <button
            key={item.text}
            onClick={item.onClick}
            className="flex gap-7 items-center rounded-lg cursor-pointer hover:shadow-md hover:bg-gray-200 p-3 text-left"
          >
            {item.icon}
            <span>{item.text}</span>
          </button>
        ))}
      </div>
      <Modal
        children={<CreatePost />}
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
};

export default SidebarPage;
