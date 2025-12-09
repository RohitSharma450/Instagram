import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { setSelectedUser } from "../redux/slice/chatSlice";

const SugestedUser = () => {
  const dispatch = useDispatch();
  const { suggested } = useSelector((store) => store.user);
  const { onlineUser } = useSelector((store) => store.chat);
  let isOnline;

  return (
    <div className="w-1/3 pt-5">
      <div className="flex flex-col">
        <h1 className="mb-5 text-2xl font-bold border-b px-5 pb-5">
          <Link to={"/"}>Instagram</Link>
        </h1>
        <div className="px-5">
          {suggested.map((user) => (
            <div
              key={user._id}
              onClick={() => dispatch(setSelectedUser(user))}
              className="flex items-center gap-4 p-2 cursor-pointer"
            >
              <img
                src={user.profilePicture}
                alt="user-image"
                className="h-12 w-12 rounded-full"
              />
              <div className="text-sm">
                <h2>{user.username}</h2>
                <p
                  className={`font-bold ${
                    onlineUser.includes(user._id)
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {onlineUser.includes(user._id) ? "Online" : "Offline"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SugestedUser;
