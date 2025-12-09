import React from "react";
import LeftSidebarPage from "./LeftSidebarPage";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <LeftSidebarPage />
      <Outlet />
    </div>
  );
};

export default Layout;
