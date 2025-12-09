import React from "react";
import FeedPage from "./FeedPage";
import { Outlet } from "react-router-dom";
import RightSidebarPage from "./RightSidebarPage";
import GetAllPosts from "../hocs/GetAllPosts";
import withAuth from "../hocs/withAuth";

const HomePage = () => {
  GetAllPosts();
  return (
    <div className="flex">
      <div className="flex-grow">
        <FeedPage />
        <Outlet />
      </div>
      <RightSidebarPage />
    </div>
  );
};

export default withAuth(HomePage);
