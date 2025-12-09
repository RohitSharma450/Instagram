import React from "react";
import { useSelector } from "react-redux";
import Suggested from "../components/Suggested";
import getAllSuggestions from "../hocs/getAllSuggestions";

const RightSidebarPage = () => {
  const user = useSelector((store) => store.user.value);
  getAllSuggestions();

  return (
    <div className="pr-10 absolute right-0 pt-10 w-1/4">
      <div className="flex items-center gap-3">
        <img
          src={user.profilePicture}
          alt="user-profile"
          className="h-10 w-10 rounded-full"
        />
        <div className="flex flex-col text-sm">
          <h3 className="font-bold">{user.username}</h3>
          <p>Author</p>
        </div>
      </div>
      <Suggested />
    </div>
  );
};

export default RightSidebarPage;
