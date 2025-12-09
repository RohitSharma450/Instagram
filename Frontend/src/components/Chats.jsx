import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import { FiMessageCircle } from "react-icons/fi";
import axios from "axios";
import { setChatMessages, setSelectedUser } from "../redux/slice/chatSlice";

const Chats = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const { selectedUser, chatMessages } = useSelector((store) => store.chat);
  const { socket } = useSelector((store) => store.socket);
  const user = useSelector((store) => store.user.value);
  const reciverId = selectedUser ? selectedUser._id : null;

  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedUser) return;

      try {
        const res = await axios.get(
          `http://localhost:3000/api/msg/get-msg/${selectedUser._id}`,
          { withCredentials: true }
        );

        if (res.data.success) {
          dispatch(setChatMessages(res.data.message));
        }
      } catch (error) {
        console.log("Error fetching messages: ", error);
      }
    };

    fetchMessages();
  }, [selectedUser, dispatch]);

  useEffect(() => {
    socket?.on("newMsg", (newMsg) => {
      dispatch(setChatMessages([...chatMessages, newMsg]));
    });

    return () => {
      socket?.off("newMsg");
    };
  }, [setChatMessages, chatMessages]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setText("");

    try {
      let res = await axios.post(
        `http://localhost:3000/api/msg/send-msg/${reciverId}`,
        { message: text },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setChatMessages([...chatMessages, res.data.messages]));
      }
    } catch (error) {
      console.log("Chat Error: ", error);
    }
  };

  useEffect(() => {
    return () => {
      dispatch(setSelectedUser(null));
    };
  }, []);

  return (
    <div className="border-l w-full h-full flex flex-col">
      {selectedUser ? (
        <>
          <div className="z-2 bg-white border-b">
            <h2 className="p-6">{selectedUser.username}</h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            <div className="flex flex-col items-center justify-center pt-10">
              <img
                src={selectedUser.profilePicture}
                alt="user"
                className="w-20 h-20 rounded-full object-contain"
              />
              <h2 className="p-1 font-bold">{selectedUser.username}</h2>
              <Link to={`/profile/${selectedUser._id}`}>
                <Button className={"bg-black text-white px-4 py-2 rounded"}>
                  Profile
                </Button>
              </Link>
            </div>

            {Array.isArray(chatMessages) &&
              chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.senderId === user._id ? "justify-end" : "justify-start"
                  }`}
                >
                  <span
                    className={`py-2 px-4  rounded-xl ${
                      msg.senderId === user._id
                        ? " bg-blue-200"
                        : " bg-gray-200"
                    }`}
                  >
                    {msg.message}
                  </span>
                </div>
              ))}
          </div>

          <form
            onSubmit={submitHandler}
            className="border-t flex px-6 py-2 bg-white z-10"
          >
            <input
              type="text"
              name="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="px-6 py-5 w-full outline-none"
              placeholder="Type message here..."
            />
            <Button
              className={`text-blue-600 ${
                !text.trim() ? "opacity-50 cursor-not-allowed" : ""
              }`}
              disabled={!text.trim()}
            >
              Post
            </Button>
          </form>
        </>
      ) : (
        <div className="flex flex-col h-screen justify-center items-center text-gray-500 mt-10">
          <FiMessageCircle className="text-8xl" />
          <h2 className="font-bold text-2xl">Your messages</h2>
          <p>Select a user to start chatting</p>
        </div>
      )}
    </div>
  );
};

export default Chats;
