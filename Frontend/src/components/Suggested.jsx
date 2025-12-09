import React from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const Suggested = () => {
  const { suggested } = useSelector((store) => store.user);
  return (
    <div>
      <div className="flex items-center justify-between pt-7">
        <p>Suggested for you</p>
        <p>See All</p>
      </div>
      {suggested &&
        suggested.map((user) => (
          <div className="flex justify-between items-center" key={user._id}>
            <div className="flex items-center gap-3 pt-7">
              <img
                src={user.profilePicture}
                alt="user-profile"
                className="h-10 w-10 rounded-full"
              />
              <div className="flex flex-col text-sm ">
                <Link to={`/profile/${user?._id}`}>
                  <h3 className="font-bold cursor-pointer">{user.username}</h3>
                </Link>
                <p>{user.bio || "I am Full Stack Developer Soon"}</p>
              </div>
            </div>
            <div className="flex items-center pt-6">
              <p className="text-blue-400">follow</p>
            </div>
          </div>
        ))}
    </div>
  );
};

export default Suggested;
