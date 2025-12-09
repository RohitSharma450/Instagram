import React from "react";
import SugestedUser from "../components/SugestedUser";
import Chats from "../components/Chats";

const MessagesPage = () => {
  return (
    <div className="flex h-screen">
      <SugestedUser />
      <Chats />
    </div>
  );
};

export default MessagesPage;
